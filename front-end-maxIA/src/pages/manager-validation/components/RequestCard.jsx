import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const RequestCard = ({ request, onApprove, onReject, onViewDetails }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  const getLeaveTypeColor = (type) => {
    const colors = {
      'Congé payé': 'bg-accent/10 text-accent border-accent/20',
      'Maladie': 'bg-error/10 text-error border-error/20',
      'Congé sans solde': 'bg-warning/10 text-warning border-warning/20',
      'Formation': 'bg-success/10 text-success border-success/20'
    };
    return colors?.[type] || 'bg-muted text-muted-foreground border-border';
  };

  return (
    <div className="bg-card rounded-xl border border-border p-4 md:p-6 hover:shadow-md transition-smooth">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-sm md:text-base font-semibold text-primary">
                {request?.employeeName?.split(' ')?.map(n => n?.[0])?.join('')}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base md:text-lg font-semibold text-foreground truncate">
                {request?.employeeName}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground">
                {request?.employeeEmail}
              </p>
            </div>
          </div>
          <StatusIndicator status={request?.status} size="sm" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Icon name="Calendar" size={16} className="text-muted-foreground flex-shrink-0" />
            <span className="text-foreground">
              {formatDate(request?.startDate)} - {formatDate(request?.endDate)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Icon name="Clock" size={16} className="text-muted-foreground flex-shrink-0" />
            <span className="text-foreground">
              {calculateDuration(request?.startDate, request?.endDate)} jour(s)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs md:text-sm font-medium border ${getLeaveTypeColor(request?.leaveType)}`}>
            <Icon name="Tag" size={14} />
            {request?.leaveType}
          </span>
        </div>

        {request?.reason && (
          <div className="bg-muted rounded-lg p-3">
            <p className="text-xs md:text-sm text-foreground line-clamp-2">
              <span className="font-medium">Motif: </span>
              {request?.reason}
            </p>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <button
            onClick={() => onViewDetails(request)}
            className="text-xs md:text-sm text-primary hover:text-primary/80 font-medium transition-smooth flex items-center gap-1"
          >
            <Icon name="Eye" size={16} />
            Voir détails
          </button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onReject(request)}
              iconName="X"
              iconPosition="left"
              className="text-error hover:bg-error/10 border-error/20"
            >
              Refuser
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => onApprove(request)}
              iconName="Check"
              iconPosition="left"
              className="bg-success hover:bg-success/90 text-white"
            >
              Valider
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestCard;