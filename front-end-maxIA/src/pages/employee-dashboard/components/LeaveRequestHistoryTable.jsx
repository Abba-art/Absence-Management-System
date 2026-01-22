import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import StatusIndicator from '../../../components/ui/StatusIndicator';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const LeaveRequestHistoryTable = ({ requests }) => {
  const [filter, setFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');
  const navigate = useNavigate();

  const filteredRequests = requests?.filter(request => {
    if (filter === 'all') return true;
    return request?.status === filter;
  });

  const sortedRequests = [...filteredRequests]?.sort((a, b) => {
    const dateA = new Date(a.startDate.split('/').reverse().join('-'));
    const dateB = new Date(b.startDate.split('/').reverse().join('-'));
    return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
  });

  const filterOptions = [
    { value: 'all', label: 'Toutes', icon: 'List' },
    { value: 'En attente', label: 'En attente', icon: 'Clock' },
    { value: 'Validée', label: 'Validées', icon: 'CheckCircle2' },
    { value: 'Refusée', label: 'Refusées', icon: 'XCircle' }
  ];

  return (
    <div className="card" id="history-section">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Icon name="History" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-foreground">
              Historique des demandes
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground">
              {sortedRequests?.length} demande{sortedRequests?.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {filterOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => setFilter(option?.value)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-smooth ${
                filter === option?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name={option?.icon} size={16} />
              <span className="hidden sm:inline">{option?.label}</span>
            </button>
          ))}
          <button
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className="p-2 rounded-lg bg-muted hover:bg-muted/80 transition-smooth"
            aria-label="Trier par date"
          >
            <Icon 
              name={sortOrder === 'desc' ? 'ArrowDownWideNarrow' : 'ArrowUpWideNarrow'} 
              size={16} 
            />
          </button>
        </div>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Période
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Type de congé
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Durée
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Statut
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                Date de demande
              </th>
              <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedRequests?.map((request) => (
              <tr 
                key={request?.id}
                className="border-b border-border hover:bg-muted/50 transition-smooth cursor-pointer"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Icon name="Calendar" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground font-medium">
                      {request?.startDate} - {request?.endDate}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <Icon 
                      name={request?.type === 'Congé payé' ? 'Palmtree' : 'Stethoscope'} 
                      size={16} 
                      className="text-muted-foreground" 
                    />
                    <span className="text-sm text-foreground">{request?.type}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm font-medium text-foreground">
                    {request?.duration} jour{request?.duration > 1 ? 's' : ''}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <StatusIndicator status={request?.status} size="sm" />
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-muted-foreground">
                    {request?.requestDate}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Détails
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {sortedRequests?.map((request) => (
          <div 
            key={request?.id}
            className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-smooth"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon 
                  name={request?.type === 'Congé payé' ? 'Palmtree' : 'Stethoscope'} 
                  size={18} 
                  className="text-primary" 
                />
                <span className="text-sm font-semibold text-foreground">
                  {request?.type}
                </span>
              </div>
              <StatusIndicator status={request?.status} size="sm" />
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Calendar" size={14} className="text-muted-foreground" />
                <span className="text-foreground">
                  {request?.startDate} - {request?.endDate}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Clock" size={14} className="text-muted-foreground" />
                <span className="text-foreground">
                  {request?.duration} jour{request?.duration > 1 ? 's' : ''}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon name="FileText" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">
                  Demandé le {request?.requestDate}
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              fullWidth
              iconName="Eye"
              iconPosition="left"
            >
              Voir les détails
            </Button>
          </div>
        ))}
      </div>
      {sortedRequests?.length === 0 && (
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
            <Icon name="Inbox" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Aucune demande trouvée
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            {filter === 'all' ? "Vous n'avez pas encore créé de demande de congé" : `Aucune demande avec le statut "${filter}"`
            }
          </p>
          {filter === 'all' && (
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={() => navigate('/leave-request-form')}
            >
              Créer une demande
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default LeaveRequestHistoryTable;