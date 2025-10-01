
import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import { Task, TaskStatus } from '../../types';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';

const TaskItem: React.FC<{ task: Task }> = ({ task }) => {
    // FIX: Used useNavigate for navigation.
    const navigate = useNavigate();
    const statusColors = {
        [TaskStatus.Overdue]: 'border-l-4 border-red-500',
        [TaskStatus.Due]: 'border-l-4 border-yellow-500',
        [TaskStatus.Upcoming]: 'border-l-4 border-blue-500',
        [TaskStatus.Done]: 'border-l-4 border-green-500',
    }

    return (
        <Card className={`mb-3 ${statusColors[task.status]}`} onClick={() => navigate(`/patient/${task.patient.id}`)}>
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-gray-800">{task.title}</h3>
                    <p className="text-sm text-gray-600">{task.patient.name} ({task.patient.type})</p>
                    <p className="text-xs text-gray-500">Due: {new Date(task.dueDate).toDateString()}</p>
                </div>
                <button className="bg-green-500 text-white px-3 py-1 text-sm rounded-full hover:bg-green-600">
                    Done
                </button>
            </div>
        </Card>
    );
}

const AshaTasks: React.FC = () => {
  const { tasks } = useAppContext();
  const [activeTab, setActiveTab] = useState<'Overdue' | 'Today' | 'Upcoming'>('Today');

  const overdueTasks = tasks.filter(t => t.status === TaskStatus.Overdue);
  const todayTasks = tasks.filter(t => t.status === TaskStatus.Due);
  const upcomingTasks = tasks.filter(t => t.status === TaskStatus.Upcoming);

  const TABS = {
      'Overdue': overdueTasks,
      'Today': todayTasks,
      'Upcoming': upcomingTasks
  };

  return (
    <div>
      <TopBar title="Tasks" />
      <div className="border-b border-gray-200 bg-white sticky top-[73px] z-30">
          <nav className="-mb-px flex justify-around" aria-label="Tabs">
              {Object.keys(TABS).map((tab) => (
                  <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`w-1/3 py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                  >
                      {tab} ({TABS[tab as keyof typeof TABS].length})
                  </button>
              ))}
          </nav>
      </div>
      <PageWrapper>
        {TABS[activeTab].length > 0 ? (
            TABS[activeTab].map(task => <TaskItem key={task.id} task={task} />)
        ) : (
            <Card className="text-center text-gray-500 py-10">
                <p>No {activeTab.toLowerCase()} tasks.</p>
            </Card>
        )}
      </PageWrapper>
    </div>
  );
};

export default AshaTasks;
