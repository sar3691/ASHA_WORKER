
import React, { useState } from 'react';
// FIX: Replaced useHistory with useNavigate for v6 compatibility.
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import TopBar from '../../components/layout/TopBar';
import PageWrapper from '../../components/layout/PageWrapper';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Patient, RiskLevel } from '../../types';
import { ChevronRightIcon } from '../../components/icons/Icons';

const PatientListItem: React.FC<{ patient: Patient }> = ({ patient }) => {
    // FIX: Used useNavigate for navigation.
    const navigate = useNavigate();
    return (
        <Card className="mb-3" onClick={() => navigate(`/patient/${patient.id}`)}>
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-600 rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-4">
                        {patient.name.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">{patient.name}</h3>
                        <p className="text-sm text-gray-600">{patient.phone || `DOB: ${patient.dob}`}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <Badge level={patient.riskLevel} />
                    <ChevronRightIcon className="h-6 w-6 text-gray-400" />
                </div>
            </div>
        </Card>
    );
};

const AshaPatients: React.FC = () => {
    const { patients } = useAppContext();
    const [activeTab, setActiveTab] = useState<'Mothers' | 'Children'>('Mothers');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = patients.filter(p => 
        p.type === activeTab.slice(0, -1) &&
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <TopBar title="Patients" />
            <div className="p-4 bg-white border-b sticky top-[73px] z-30">
                 <input
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>
            <div className="border-b border-gray-200 bg-white sticky top-[141px] z-30">
                <nav className="-mb-px flex justify-around" aria-label="Tabs">
                    {['Mothers', 'Children'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            <PageWrapper>
                {filteredPatients.length > 0 ? (
                    filteredPatients.map(p => <PatientListItem key={p.id} patient={p} />)
                ) : (
                    <Card className="text-center text-gray-500 py-10">
                        <p>No patients found.</p>
                    </Card>
                )}
            </PageWrapper>
        </div>
    );
};

export default AshaPatients;
