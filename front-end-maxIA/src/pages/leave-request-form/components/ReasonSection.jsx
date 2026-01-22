import React from 'react';
import Icon from '../../../components/AppIcon';

const ReasonSection = ({ reason, onReasonChange, error }) => {
  const maxLength = 500;
  const remainingChars = maxLength - reason?.length;

  return (
    <div className="space-y-4 md:space-y-6">
      <h3 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
        <span className="w-6 h-6 md:w-8 md:h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm md:text-base font-bold">
          3
        </span>
        Motif de la Demande
      </h3>
      <div className="space-y-2">
        <label className="block text-sm md:text-base font-medium text-foreground">
          Raison (Optionnel)
        </label>
        <p className="text-xs md:text-sm text-muted-foreground">
          Fournissez des détails supplémentaires si nécessaire
        </p>
        
        <textarea
          value={reason}
          onChange={(e) => onReasonChange(e?.target?.value)}
          placeholder="Décrivez brièvement la raison de votre demande de congé..."
          maxLength={maxLength}
          rows={5}
          className={`w-full px-3 md:px-4 py-2 md:py-3 text-sm md:text-base bg-input border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none ${
            error ? 'border-error' : 'border-border'
          }`}
        />

        <div className="flex items-center justify-between text-xs md:text-sm">
          <span className={`${remainingChars < 50 ? 'text-warning' : 'text-muted-foreground'}`}>
            {remainingChars} caractères restants
          </span>
          {error && (
            <span className="text-error flex items-center gap-1">
              <Icon name="AlertCircle" size={14} />
              {error}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReasonSection;