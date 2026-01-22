import React from 'react';
import Icon from '../../../components/AppIcon';

const LeaveBalanceCard = ({ type, remaining, total, icon, color }) => {
  const percentage = (remaining / total) * 100;

  return (
    <div className="card hover:shadow-lg transition-smooth">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon name={icon} size={24} color="#FFFFFF" />
        </div>
        <span className="text-xs font-medium text-muted-foreground px-2 py-1 bg-muted rounded-md">
          {remaining}/{total} jours
        </span>
      </div>
      <h3 className="text-base md:text-lg font-semibold text-foreground mb-2">
        {type}
      </h3>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Jours restants</span>
          <span className="text-2xl md:text-3xl font-bold text-foreground">
            {remaining}
          </span>
        </div>

        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${color}`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="text-xs text-muted-foreground">
          {percentage?.toFixed(0)}% disponible
        </p>
      </div>
    </div>
  );
};

export default LeaveBalanceCard;