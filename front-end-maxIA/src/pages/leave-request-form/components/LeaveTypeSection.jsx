import React from 'react';
import Select from '../../../components/ui/Select';

const LeaveTypeSection = ({ leaveType, onLeaveTypeChange, error }) => {
  const leaveTypeOptions = [
    { 
      value: 'conge_paye', 
      label: 'Congé Payé',
      description: 'Congé annuel rémunéré'
    },
    { 
      value: 'maladie', 
      label: 'Maladie',
      description: 'Arrêt maladie avec justificatif'
    },
    { 
      value: 'conge_sans_solde', 
      label: 'Congé Sans Solde',
      description: 'Congé non rémunéré'
    },
    { 
      value: 'conge_parental', 
      label: 'Congé Parental',
      description: 'Congé pour raisons familiales'
    },
    { 
      value: 'formation', 
      label: 'Formation',
      description: 'Congé de formation professionnelle'
    },
    { 
      value: 'evenement_familial', 
      label: 'Événement Familial',
      description: 'Mariage, naissance, décès'
    }
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <h3 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
        <span className="w-6 h-6 md:w-8 md:h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm md:text-base font-bold">
          2
        </span>
        Type de Congé
      </h3>

      <Select
        label="Sélectionnez le type de congé"
        description="Choisissez la catégorie correspondant à votre demande"
        placeholder="-- Choisir un type --"
        options={leaveTypeOptions}
        value={leaveType}
        onChange={onLeaveTypeChange}
        error={error}
        required
        searchable
      />
    </div>
  );
};

export default LeaveTypeSection;