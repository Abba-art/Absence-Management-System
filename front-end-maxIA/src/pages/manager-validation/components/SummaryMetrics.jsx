import React from 'react';
import Icon from '../../../components/AppIcon';

const SummaryMetrics = ({ metrics }) => {
  const metricCards = [
    {
      id: 1,
      label: 'Demandes en attente',
      value: metrics?.pendingRequests,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    },
    {
      id: 2,
      label: 'Validées ce mois',
      value: metrics?.approvedThisMonth,
      icon: 'CheckCircle2',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      id: 3,
      label: 'Refusées ce mois',
      value: metrics?.rejectedThisMonth,
      icon: 'XCircle',
      color: 'text-error',
      bgColor: 'bg-error/10',
      borderColor: 'border-error/20'
    },
    {
      id: 4,
      label: 'Équipe absente',
      value: metrics?.teamAbsent,
      icon: 'Users',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {metricCards?.map((metric) => (
        <div
          key={metric?.id}
          className={`bg-card rounded-xl border ${metric?.borderColor} p-4 md:p-6 hover:shadow-md transition-smooth`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-xs md:text-sm text-muted-foreground mb-2">
                {metric?.label}
              </p>
              <p className="text-2xl md:text-3xl font-bold text-foreground">
                {metric?.value}
              </p>
            </div>
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-lg ${metric?.bgColor} flex items-center justify-center flex-shrink-0`}>
              <Icon name={metric?.icon} size={20} className={metric?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryMetrics;