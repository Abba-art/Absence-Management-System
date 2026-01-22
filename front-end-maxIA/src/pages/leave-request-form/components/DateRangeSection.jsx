import React from 'react';
import Input from '../../../components/ui/Input';

const DateRangeSection = ({ startDate, endDate, onStartDateChange, onEndDateChange, errors }) => {
  const today = new Date()?.toISOString()?.split('T')?.[0];
  
  const calculateDuration = () => {
    if (!startDate || !endDate) return null;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    return diffDays;
  };

  const duration = calculateDuration();

  return (
    <div className="space-y-4 md:space-y-6">
      <h3 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
        <span className="w-6 h-6 md:w-8 md:h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm md:text-base font-bold">
          1
        </span>
        Période de Congé
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          type="date"
          label="Date de Début"
          description="Sélectionnez la date de début de votre congé"
          value={startDate}
          onChange={(e) => onStartDateChange(e?.target?.value)}
          error={errors?.startDate}
          required
          min={today}
        />

        <Input
          type="date"
          label="Date de Fin"
          description="Sélectionnez la date de fin de votre congé"
          value={endDate}
          onChange={(e) => onEndDateChange(e?.target?.value)}
          error={errors?.endDate}
          required
          min={startDate || today}
          disabled={!startDate}
        />
      </div>
      {duration && (
        <div className="p-3 md:p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-2 text-accent">
            <span className="text-sm md:text-base font-medium">
              Durée totale:
            </span>
            <span className="text-lg md:text-xl font-bold">
              {duration} {duration === 1 ? 'jour' : 'jours'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DateRangeSection;