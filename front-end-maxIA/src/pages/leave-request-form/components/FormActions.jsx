import React from 'react';
import Button from '../../../components/ui/Button';

const FormActions = ({ onSubmit, onCancel, isSubmitting }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6 border-t border-border">
      <Button
        variant="default"
        size="lg"
        onClick={onSubmit}
        loading={isSubmitting}
        disabled={isSubmitting}
        iconName="Send"
        iconPosition="left"
        className="flex-1 sm:flex-initial"
      >
        Soumettre la Demande
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        onClick={onCancel}
        disabled={isSubmitting}
        iconName="X"
        iconPosition="left"
        className="flex-1 sm:flex-initial"
      >
        Annuler
      </Button>
    </div>
  );
};

export default FormActions;