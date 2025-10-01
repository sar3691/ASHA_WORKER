import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { UserRole, Patient, Task, RiskLevel, TaskStatus, TaskType } from '../types';
import { LanguageCode } from '../translations';


interface AppContextType {
  isAuthenticated: boolean;
  userRole: UserRole | null;
  isOffline: boolean;
  syncStatus: 'Synced' | 'Syncing...' | 'Offline';
  patients: Patient[];
  tasks: Task[];
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  onboardingRole: UserRole | null;
  setOnboardingRole: (role: UserRole | null) => void;
  login: (name: string, phone: string) => void;
  logout: () => void;
  toggleOffline: () => void;
  addMother: (mother: Omit<Patient, 'id' | 'type' | 'riskLevel' | 'overdueTasks'>) => void;
  findPatientById: (id: string) => Patient | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const MOCK_PATIENTS: Patient[] = [
    { id: '1', name: 'Priya Sharma', phone: '9876543210', dob: '1995-05-20', riskLevel: RiskLevel.High, type: 'Mother', edd: '2024-09-15', lastVisit: '2024-07-10', overdueTasks: 1 },
    { id: '2', name: 'Sunita Devi', phone: '9876543211', dob: '1998-02-10', riskLevel: RiskLevel.Moderate, type: 'Mother', edd: '2024-10-22', lastVisit: '2024-07-01', overdueTasks: 0 },
    { id: '3', name: 'Anjali Kumar', phone: '9876543212', dob: '1992-11-30', riskLevel: RiskLevel.OK, type: 'Mother', edd: '2024-08-05', lastVisit: '2024-07-15', overdueTasks: 0 },
    { id: '4', name: 'Baby of Priya', dob: '2023-01-15', riskLevel: RiskLevel.OK, type: 'Child', overdueTasks: 0 },
];

const MOCK_TASKS: Task[] = [
    { id: 't1', title: 'ANC Visit (36w)', dueDate: '2024-07-20', patient: MOCK_PATIENTS[0], type: TaskType.ANC, status: TaskStatus.Overdue },
    { id: 't2', title: 'Penta-1 Vaccine', dueDate: new Date().toISOString().split('T')[0], patient: MOCK_PATIENTS[3], type: TaskType.Vaccine, status: TaskStatus.Due },
    { id: 't3', title: 'ANC Visit (28w)', dueDate: '2024-08-10', patient: MOCK_PATIENTS[1], type: TaskType.ANC, status: TaskStatus.Upcoming },
    { id: 't4', title: 'Follow-up Call', dueDate: new Date().toISOString().split('T')[0], patient: MOCK_PATIENTS[2], type: TaskType.FollowUp, status: TaskStatus.Due },
];


export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [syncStatus, setSyncStatus] = useState<'Synced' | 'Syncing...' | 'Offline'>('Synced');
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [onboardingRole, setOnboardingRole] = useState<UserRole | null>(null);

  const login = (name: string, phone: string) => {
    if (!onboardingRole) {
        console.error("Login attempt without a role selected during onboarding.");
        return;
    }
    console.log(`Logging in ${name} as ${onboardingRole}`);
    setIsAuthenticated(true);
    setUserRole(onboardingRole);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  const toggleOffline = () => {
    setIsOffline(prev => {
      setSyncStatus(!prev ? 'Offline' : 'Synced');
      return !prev;
    });
  };

  const addMother = (motherData: Omit<Patient, 'id' | 'type' | 'riskLevel' | 'overdueTasks'>) => {
    const newMother: Patient = {
        ...motherData,
        id: `p_${new Date().getTime()}`, // More robust ID generation
        type: 'Mother',
        riskLevel: RiskLevel.OK, // Default risk level
        overdueTasks: 0,
    };
    setPatients(prev => [...prev, newMother]);
    // Here you would also generate ANC schedule tasks
  };
  
  const findPatientById = useCallback((id: string) => {
    return patients.find(p => p.id === id);
  }, [patients]);


  return (
    <AppContext.Provider value={{ 
        isAuthenticated, 
        userRole, 
        isOffline, 
        syncStatus, 
        patients, 
        tasks, 
        login, 
        logout, 
        toggleOffline, 
        addMother, 
        findPatientById,
        language,
        setLanguage,
        onboardingRole,
        setOnboardingRole
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};