import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavigation from '../../components/ui/RoleBasedNavigation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { Checkbox } from '../../components/ui/Checkbox';
import SummaryMetrics from './components/SummaryMetrics';
import FilterControls from './components/FilterControls';
import RequestTable from './components/RequestTable';
import RequestCard from './components/RequestCard';
import RequestDetailsModal from './components/RequestDetailsModal';
import RejectionModal from './components/RejectionModal';
import BulkActionsBar from './components/BulkActionsBar';

const ManagerValidation = () => {
  const navigate = useNavigate();

  const mockUser = {
    id: 'MGR001',
    displayName: 'Sophie Martin',
    email: 'sophie.martin@company.fr',
    role: 'manager',
    department: 'Ressources Humaines'
  };

  const mockRequests = [
    {
      id: 'REQ001',
      employeeName: 'Jean Dupont',
      employeeEmail: 'jean.dupont@company.fr',
      department: 'Développement',
      leaveType: 'Congé payé',
      startDate: '2026-02-10',
      endDate: '2026-02-14',
      reason: 'Vacances familiales prévues depuis plusieurs mois. Besoin de me ressourcer avec ma famille.',
      status: 'En attente',
      submittedAt: '2026-01-15T09:30:00',
      currentBalance: 25,
      usedThisYear: 5
    },
    {
      id: 'REQ002',
      employeeName: 'Marie Laurent',
      employeeEmail: 'marie.laurent@company.fr',
      department: 'Marketing',
      leaveType: 'Maladie',
      startDate: '2026-01-23',
      endDate: '2026-01-24',
      reason: 'Consultation médicale urgente et période de repos recommandée par le médecin.',
      status: 'En attente',
      submittedAt: '2026-01-20T14:15:00',
      currentBalance: 22,
      usedThisYear: 3
    },
    {
      id: 'REQ003',
      employeeName: 'Pierre Moreau',
      employeeEmail: 'pierre.moreau@company.fr',
      department: 'Ventes',
      leaveType: 'Congé payé',
      startDate: '2026-03-01',
      endDate: '2026-03-07',
      reason: 'Voyage à l\'étranger planifié avec réservations confirmées.',
      status: 'En attente',
      submittedAt: '2026-01-18T11:45:00',
      currentBalance: 28,
      usedThisYear: 2
    },
    {
      id: 'REQ004',
      employeeName: 'Claire Bernard',
      employeeEmail: 'claire.bernard@company.fr',
      department: 'Finance',
      leaveType: 'Formation',
      startDate: '2026-02-15',
      endDate: '2026-02-17',
      reason: 'Formation professionnelle certifiante en comptabilité avancée.',
      status: 'Validée',
      submittedAt: '2026-01-10T10:20:00',
      currentBalance: 24,
      usedThisYear: 6
    },
    {
      id: 'REQ005',
      employeeName: 'Thomas Petit',
      employeeEmail: 'thomas.petit@company.fr',
      department: 'IT',
      leaveType: 'Congé sans solde',
      startDate: '2026-04-01',
      endDate: '2026-04-15',
      reason: 'Projet personnel nécessitant une absence prolongée.',
      status: 'Refusée',
      submittedAt: '2026-01-12T16:00:00',
      currentBalance: 20,
      usedThisYear: 10
    },
    {
      id: 'REQ006',
      employeeName: 'Isabelle Roux',
      employeeEmail: 'isabelle.roux@company.fr',
      department: 'Développement',
      leaveType: 'Congé payé',
      startDate: '2026-02-20',
      endDate: '2026-02-21',
      reason: 'Événement familial important nécessitant ma présence.',
      status: 'En attente',
      submittedAt: '2026-01-19T13:30:00',
      currentBalance: 26,
      usedThisYear: 4
    }
  ];

  const [requests, setRequests] = useState(mockRequests);
  const [selectedRequests, setSelectedRequests] = useState([]);
  const [viewMode, setViewMode] = useState('table');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [rejectionRequest, setRejectionRequest] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    leaveType: 'all',
    status: 'all',
    startDate: ''
  });

  const metrics = useMemo(() => {
    const pending = requests?.filter(r => r?.status === 'En attente')?.length;
    const approved = requests?.filter(r => r?.status === 'Validée')?.length;
    const rejected = requests?.filter(r => r?.status === 'Refusée')?.length;
    
    const today = new Date();
    const teamAbsent = requests?.filter(r => {
      const start = new Date(r.startDate);
      const end = new Date(r.endDate);
      return r?.status === 'Validée' && today >= start && today <= end;
    })?.length;

    return {
      pendingRequests: pending,
      approvedThisMonth: approved,
      rejectedThisMonth: rejected,
      teamAbsent: teamAbsent
    };
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return requests?.filter(request => {
      const matchesSearch = request?.employeeName?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                          request?.employeeEmail?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      const matchesType = filters?.leaveType === 'all' || request?.leaveType === filters?.leaveType;
      const matchesStatus = filters?.status === 'all' || request?.status === filters?.status;
      const matchesDate = !filters?.startDate || request?.startDate >= filters?.startDate;

      return matchesSearch && matchesType && matchesStatus && matchesDate;
    });
  }, [requests, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      leaveType: 'all',
      status: 'all',
      startDate: ''
    });
  };

  const handleApprove = (request) => {
    setRequests(prev => prev?.map(r => 
      r?.id === request?.id ? { ...r, status: 'Validée' } : r
    ));
    setSelectedRequests(prev => prev?.filter(id => id !== request?.id));
  };

  const handleReject = (request) => {
    setRejectionRequest(request);
  };

  const handleConfirmRejection = (request, reason) => {
    setRequests(prev => prev?.map(r => 
      r?.id === request?.id ? { ...r, status: 'Refusée', rejectionReason: reason } : r
    ));
    setSelectedRequests(prev => prev?.filter(id => id !== request?.id));
    setRejectionRequest(null);
  };

  const handleBulkApprove = () => {
    setRequests(prev => prev?.map(r => 
      selectedRequests?.includes(r?.id) ? { ...r, status: 'Validée' } : r
    ));
    setSelectedRequests([]);
  };

  const handleBulkReject = () => {
    const firstSelected = requests?.find(r => selectedRequests?.includes(r?.id));
    if (firstSelected) {
      setRejectionRequest(firstSelected);
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const toggleRequestSelection = (requestId) => {
    setSelectedRequests(prev => 
      prev?.includes(requestId) 
        ? prev?.filter(id => id !== requestId)
        : [...prev, requestId]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavigation user={mockUser} onLogout={handleLogout} />
      <main className="main-content">
        <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Validation des demandes
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Gérez et validez les demandes de congé de votre équipe
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('table')}
                iconName="Table"
              />
              <Button
                variant={viewMode === 'cards' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('cards')}
                iconName="LayoutGrid"
              />
            </div>
          </div>

          <SummaryMetrics metrics={metrics} />

          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="p-4 md:p-6 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Icon name="ClipboardList" size={24} className="text-primary" />
                  <div>
                    <h2 className="text-lg md:text-xl font-semibold text-foreground">
                      Demandes en attente
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {filteredRequests?.filter(r => r?.status === 'En attente')?.length} demande(s) à traiter
                    </p>
                  </div>
                </div>

                {selectedRequests?.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Checkbox
                      checked={selectedRequests?.length === filteredRequests?.filter(r => r?.status === 'En attente')?.length}
                      onChange={(e) => {
                        if (e?.target?.checked) {
                          setSelectedRequests(filteredRequests?.filter(r => r?.status === 'En attente')?.map(r => r?.id));
                        } else {
                          setSelectedRequests([]);
                        }
                      }}
                      label="Tout sélectionner"
                    />
                  </div>
                )}
              </div>
            </div>

            {filteredRequests?.length === 0 ? (
              <div className="p-8 md:p-12 text-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <Icon name="Inbox" size={32} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Aucune demande trouvée
                </h3>
                <p className="text-sm text-muted-foreground">
                  Aucune demande ne correspond à vos critères de recherche
                </p>
              </div>
            ) : viewMode === 'table' ? (
              <RequestTable
                requests={filteredRequests}
                onApprove={handleApprove}
                onReject={handleReject}
                onViewDetails={setSelectedRequest}
              />
            ) : (
              <div className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {filteredRequests?.map(request => (
                  <RequestCard
                    key={request?.id}
                    request={request}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onViewDetails={setSelectedRequest}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      {selectedRequest && (
        <RequestDetailsModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
          onApprove={handleApprove}
          onReject={handleReject}
        />
      )}
      {rejectionRequest && (
        <RejectionModal
          request={rejectionRequest}
          onConfirm={handleConfirmRejection}
          onCancel={() => setRejectionRequest(null)}
        />
      )}
      <BulkActionsBar
        selectedCount={selectedRequests?.length}
        onApproveAll={handleBulkApprove}
        onRejectAll={handleBulkReject}
        onClearSelection={() => setSelectedRequests([])}
      />
    </div>
  );
};

export default ManagerValidation;