
import React, { useState } from 'react';
// FIX: Replaced RouteComponentProps with useParams hook for v6 compatibility.
import { useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

// FIX: Removed MatchParams interface as it's no longer needed with useParams.

// FIX: Used useParams to get route parameters instead of RouteComponentProps.
const PatientDetail: React.FC = () => {
    const { id } = useParams();
    const { findPatientById } = useAppContext();
    const [activeTab, setActiveTab] = useState('Overview');
    
    const patient = id ? findPatientById(id) : undefined;

    if (!patient) {
        return (
            <div>
                <TopBar title="Patient not found" showBack />
                <PageWrapper><p>Could not find patient details.</p></PageWrapper>
            </div>
        );
    }

    const PatientHeader = () => (
        <Card className="!p-0 overflow-visible">
            <div className="bg-blue-600 h-20 rounded-t-xl"></div>
            <div className="p-4 relative">
                <div className="absolute -top-10 left-4">
                    <div className="bg-white rounded-full h-20 w-20 flex items-center justify-center font-bold text-4xl text-blue-700 border-4 border-white shadow-md">
                       {patient.name.charAt(0)}
                    </div>
                </div>
                 <div className="mt-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">{patient.name}</h1>
                        <p className="text-gray-600">{patient.phone}</p>
                    </div>
                    <Badge level={patient.riskLevel} />
                </div>
                {patient.type === 'Mother' && patient.edd &&
                    <div className="mt-2 text-sm bg-blue-50 text-blue-700 p-2 rounded-lg">
                        <strong>EDD:</strong> {new Date(patient.edd).toDateString()}
                    </div>
                }
            </div>
        </Card>
    );

    const OverviewTab = () => (
        <Card>
            <h3 className="font-bold mb-2">Key Info</h3>
            <p><strong>DOB:</strong> {patient.dob}</p>
            {patient.lastVisit && <p><strong>Last Visit:</strong> {patient.lastVisit}</p>}
            <p><strong>Overdue Tasks:</strong> {patient.overdueTasks}</p>
        </Card>
    );
    const VisitsTab = () => (
        <Card>
            <h3 className="font-bold mb-2">Visit History</h3>
            <p className="text-gray-500 text-center py-4">No visits recorded yet.</p>
        </Card>
    );

    return (
        <div>
            <TopBar title="Patient Profile" showBack />
            <PageWrapper>
                <PatientHeader />

                <div className="border-b border-gray-200 bg-white rounded-lg shadow-sm">
                    <nav className="-mb-px flex justify-around" aria-label="Tabs">
                        {['Overview', 'Visits', 'Schedule'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`w-1/3 py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>
                
                <div className="mt-4">
                    {activeTab === 'Overview' && <OverviewTab />}
                    {activeTab === 'Visits' && <VisitsTab />}
                    {activeTab === 'Schedule' && <Card><p className="text-gray-500 text-center py-4">Schedule not available.</p></Card>}
                </div>
                
                <div className="mt-6">
                    <Button>Record Visit</Button>
                </div>
            </PageWrapper>
        </div>
    );
};

export default PatientDetail;
