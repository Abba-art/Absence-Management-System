import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessModal = ({ isOpen, onClose, requestDetails }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-card rounded-xl shadow-xl border border-border animate-scale-in">
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="CheckCircle2" size={40} className="text-success" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-semibold text-foreground">
                Demande Soumise avec Succès
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Votre demande de congé a été envoyée pour validation
              </p>
            </div>
          </div>

          {requestDetails && (
            <div className="space-y-3 p-4 bg-muted/50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Période:</span>
                <span className="font-medium text-foreground">
                  {requestDetails?.startDate} - {requestDetails?.endDate}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Type:</span>
                <span className="font-medium text-foreground">
                  {requestDetails?.type}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Durée:</span>
                <span className="font-medium text-foreground">
                  {requestDetails?.duration} jours
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Statut:</span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-warning/10 text-warning border border-warning/20 rounded text-xs font-medium">
                  <Icon name="Clock" size={12} />
                  En attente
                </span>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <Button
              variant="default"
              fullWidth
              onClick={onClose}
              iconName="LayoutDashboard"
              iconPosition="left"
            >
              Retour au Tableau de Bord
            </Button>
            
            <p className="text-xs text-center text-muted-foreground">
              Vous recevrez une notification une fois votre demande traitée
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;