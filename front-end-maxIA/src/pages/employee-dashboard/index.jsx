import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import WelcomeHeader from './components/WelcomeHeader';
import LeaveBalanceCard from './components/LeaveBalanceCard';
import QuickActionsPanel from './components/QuickActionsPanel';
import LeaveRequestHistoryTable from './components/LeaveRequestHistoryTable';
import UpcomingLeaveCard from './components/UpcomingLeaveCard';

const EmployeeDashboard = () => {
  const navigate = useNavigate();

  const [currentUser] = useState({
    id: 1,
    displayName: "Sophie Martin",
    firstName: "Sophie",
    email: "sophie.martin@company.fr",
    role: "employee",
    department: "Ressources Humaines",
    employeeId: "EMP-2024-001"
  });

  const leaveBalances = [
    {
      id: 1,
      type: "Congé payé",
      remaining: 18,
      total: 25,
      icon: "Palmtree",
      color: "bg-primary"
    },
    {
      id: 2,
      type: "Maladie",
      remaining: 8,
      total: 10,
      icon: "Stethoscope",
      color: "bg-accent"
    },
    {
      id: 3,
      type: "RTT",
      remaining: 5,
      total: 12,
      icon: "Clock",
      color: "bg-success"
    }
  ];

  const leaveRequests = [
    {
      id: 1,
      startDate: "15/02/2026",
      endDate: "19/02/2026",
      type: "Congé payé",
      duration: 5,
      status: "Validée",
      requestDate: "10/01/2026",
      reason: "Vacances d\'hiver en famille"
    },
    {
      id: 2,
      startDate: "05/03/2026",
      endDate: "07/03/2026",
      type: "Maladie",
      duration: 3,
      status: "En attente",
      requestDate: "04/03/2026",
      reason: "Consultation médicale"
    },
    {
      id: 3,
      startDate: "20/04/2026",
      endDate: "25/04/2026",
      type: "Congé payé",
      duration: 6,
      status: "En attente",
      requestDate: "15/01/2026",
      reason: "Voyage à l\'étranger"
    },
    {
      id: 4,
      startDate: "10/01/2026",
      endDate: "12/01/2026",
      type: "RTT",
      duration: 3,
      status: "Validée",
      requestDate: "20/12/2025",
      reason: "Pont de janvier"
    },
    {
      id: 5,
      startDate: "15/12/2025",
      endDate: "16/12/2025",
      type: "Congé payé",
      duration: 2,
      status: "Refusée",
      requestDate: "01/12/2025",
      reason: "Période de forte activité"
    }
  ];

  const upcomingLeaves = leaveRequests?.filter(request => {
      const startDate = new Date(request.startDate.split('/').reverse().join('-'));
      const today = new Date();
      return startDate > today && request?.status === 'Validée';
    })?.map(request => {
      const startDate = new Date(request.startDate.split('/').reverse().join('-'));
      const today = new Date();
      const daysUntil = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
      return { ...request, daysUntil };
    })?.sort((a, b) => a?.daysUntil - b?.daysUntil)?.slice(0, 3);

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation user={currentUser} onLogout={handleLogout} />
      <main className="main-content">
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
          <WelcomeHeader firstName={currentUser?.firstName} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {leaveBalances?.map((balance) => (
              <LeaveBalanceCard
                key={balance?.id}
                type={balance?.type}
                remaining={balance?.remaining}
                total={balance?.total}
                icon={balance?.icon}
                color={balance?.color}
              />
            ))}
          </div>

          <QuickActionsPanel />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <LeaveRequestHistoryTable requests={leaveRequests} />
            </div>
            <div className="lg:col-span-1">
              <UpcomingLeaveCard upcomingLeaves={upcomingLeaves} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployeeDashboard;