import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';



const QuickActionsPanel = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 1,
      title: "Nouvelle demande",
      description: "Créer une demande de congé",
      icon: "FilePlus",
      variant: "default",
      action: () => navigate('/leave-request-form')
    },
    {
      id: 2,
      title: "Historique",
      description: "Voir toutes mes demandes",
      icon: "History",
      variant: "outline",
      action: () => {
        document.getElementById('history-section')?.scrollIntoView({ 
          behavior: 'smooth' 
        });
      }
    },
    {
      id: 3,
      title: "Calendrier",
      description: "Voir le calendrier d\'équipe",
      icon: "Calendar",
      variant: "outline",
      action: () => {}
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon name="Zap" size={20} className="text-primary" />
        </div>
        <h2 className="text-lg md:text-xl font-semibold text-foreground">
          Actions rapides
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className="flex flex-col items-start gap-3 p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-smooth text-left group"
          >
            <div className="p-2 rounded-lg bg-muted group-hover:bg-primary/10 transition-smooth">
              <Icon 
                name={action?.icon} 
                size={20} 
                className="text-foreground group-hover:text-primary transition-smooth" 
              />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-1">
                {action?.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {action?.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActionsPanel;