import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const RequestDetailsModal = ({ request, onClose, onApprove, onReject }) => {
  if (!request) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-xl border border-border shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 flex items-center justify-between">
          <h2 className="text-lg md:text-xl font-semibold text-foreground">
            Détails de la demande
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-smooth"
            aria-label="Fermer"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <div className="p-4 md:p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-xl font-semibold text-primary">
                {request?.employeeName?.split(' ')?.map(n => n?.[0])?.join('')}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground">
                {request?.employeeName}
              </h3>
              <p className="text-sm text-muted-foreground">{request?.employeeEmail}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Département: {request?.department}
              </p>
            </div>
            <StatusIndicator status={request?.status} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Icon name="Calendar" size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Date de début</p>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(request?.startDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="Calendar" size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Date de fin</p>
                  <p className="text-sm font-medium text-foreground">
                    {formatDate(request?.endDate)}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Icon name="Clock" size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Durée totale</p>
                  <p className="text-sm font-medium text-foreground">
                    {calculateDuration(request?.startDate, request?.endDate)} jour(s)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Icon name="Tag" size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Type de congé</p>
                  <p className="text-sm font-medium text-foreground">
                    {request?.leaveType}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Motif de la demande</label>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-foreground whitespace-pre-wrap">
                {request?.reason || 'Aucun motif fourni'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-accent/5 border border-accent/20 rounded-lg">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Solde actuel</p>
              <p className="text-xl font-bold text-foreground">{request?.currentBalance}</p>
              <p className="text-xs text-muted-foreground">jours</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Après validation</p>
              <p className="text-xl font-bold text-accent">
                {request?.currentBalance - calculateDuration(request?.startDate, request?.endDate)}
              </p>
              <p className="text-xs text-muted-foreground">jours</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Utilisé cette année</p>
              <p className="text-xl font-bold text-foreground">{request?.usedThisYear}</p>
              <p className="text-xs text-muted-foreground">jours</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon name="Clock" size={14} />
            <span>Soumis le {formatDateTime(request?.submittedAt)}</span>
          </div>
        </div>

        <div className="sticky bottom-0 bg-card border-t border-border p-4 md:p-6 flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Fermer
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              onReject(request);
              onClose();
            }}
            iconName="X"
            iconPosition="left"
            className="text-error hover:bg-error/10 border-error/20"
          >
            Refuser
          </Button>
          <Button
            variant="default"
            onClick={() => {
              onApprove(request);
              onClose();
            }}
            iconName="Check"
            iconPosition="left"
            className="bg-success hover:bg-success/90 text-white"
          >
            Valider
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailsModal;