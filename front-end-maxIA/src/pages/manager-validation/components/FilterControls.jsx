import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterControls = ({ filters, onFilterChange, onReset }) => {
  const leaveTypeOptions = [
    { value: 'all', label: 'Tous les types' },
    { value: 'Congé payé', label: 'Congé payé' },
    { value: 'Maladie', label: 'Maladie' },
    { value: 'Congé sans solde', label: 'Congé sans solde' },
    { value: 'Formation', label: 'Formation' }
  ];

  const statusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'En attente', label: 'En attente' },
    { value: 'Validée', label: 'Validée' },
    { value: 'Refusée', label: 'Refusée' }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2">
          <span>Filtres</span>
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Réinitialiser
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="text"
          label="Rechercher un employé"
          placeholder="Nom ou email..."
          value={filters?.search}
          onChange={(e) => onFilterChange('search', e?.target?.value)}
        />

        <Select
          label="Type de congé"
          options={leaveTypeOptions}
          value={filters?.leaveType}
          onChange={(value) => onFilterChange('leaveType', value)}
        />

        <Select
          label="Statut"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        <Input
          type="date"
          label="Date de début"
          value={filters?.startDate}
          onChange={(e) => onFilterChange('startDate', e?.target?.value)}
        />
      </div>
    </div>
  );
};

export default FilterControls;