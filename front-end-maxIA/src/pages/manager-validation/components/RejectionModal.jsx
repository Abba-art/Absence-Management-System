import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const RejectionModal = ({ request, onConfirm, onCancel }) => {
  const [rejectionReason, setRejectionReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!rejectionReason?.trim()) {
      setError('Le motif de refus est obligatoire');
      return;
    }

    if (rejectionReason?.trim()?.length < 10) {
      setError('Le motif doit contenir au moins 10 caractères');
      return;
    }

    onConfirm(request, rejectionReason);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="bg-card rounded-xl border border-border shadow-xl w-full max-w-md">
        <div className="p-4 md:p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center flex-shrink-0">
              <Icon name="AlertCircle" size={20} className="text-error" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Refuser la demande
              </h2>
              <p className="text-sm text-muted-foreground">
                {request?.employeeName}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-4">
          <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
            <p className="text-sm text-foreground">
              Vous êtes sur le point de refuser cette demande de congé. Cette action nécessite une justification qui sera communiquée à l'employé.
            </p>
          </div>

          <Input
            type="textarea"
            label="Motif du refus"
            description="Expliquez clairement la raison du refus (minimum 10 caractères)"
            placeholder="Exemple: Période de forte activité, manque d'effectifs, chevauchement avec d'autres congés..."
            value={rejectionReason}
            onChange={(e) => {
              setRejectionReason(e?.target?.value);
              setError('');
            }}
            error={error}
            required
            rows={4}
          />

          <div className="flex items-start gap-2 text-xs text-muted-foreground">
            <Icon name="Info" size={14} className="mt-0.5 flex-shrink-0" />
            <p>
              L'employé recevra une notification par email avec le motif du refus.
            </p>
          </div>
        </div>

        <div className="p-4 md:p-6 border-t border-border flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
          >
            Annuler
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            iconName="X"
            iconPosition="left"
            className="bg-error hover:bg-error/90 text-white"
          >
            Confirmer le refus
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RejectionModal;