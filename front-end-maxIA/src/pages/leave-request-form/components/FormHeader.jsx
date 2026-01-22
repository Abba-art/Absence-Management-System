import React from 'react';
import Icon from '../../../components/AppIcon';

const FormHeader = ({ onCancel }) => {
  return (
    <div className="flex flex-col gap-4 md:gap-6 mb-6 md:mb-8">
      <button
        onClick={onCancel}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth w-fit"
        aria-label="Retour au tableau de bord"
      >
        <Icon name="ArrowLeft" size={20} />
        <span className="text-sm md:text-base">Retour</span>
      </button>
      
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground">
          Nouvelle Demande de Congé
        </h1>
        <p className="text-sm md:text-base text-muted-foreground">
          Remplissez le formulaire ci-dessous pour soumettre votre demande de congé
        </p>
      </div>
    </div>
  );
};

export default FormHeader;