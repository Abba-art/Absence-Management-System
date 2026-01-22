import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ firstName }) => {
  const currentDate = new Date();
  const formattedDate = currentDate?.toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const getGreeting = () => {
    const hour = currentDate?.getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  return (
    <div className="card bg-gradient-to-br from-primary to-accent text-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Sparkles" size={20} color="#FFFFFF" />
            <span className="text-sm opacity-90 capitalize">{formattedDate}</span>
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
            {getGreeting()}, {firstName} !
          </h1>
          <p className="text-sm md:text-base opacity-90">
            Bienvenue sur votre tableau de bord de gestion des congés
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs opacity-75 mb-1">Année en cours</span>
            <span className="text-2xl font-bold">{currentDate?.getFullYear()}</span>
          </div>
          <div className="p-4 rounded-full bg-white/10 backdrop-blur-sm">
            <Icon name="User" size={32} color="#FFFFFF" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;