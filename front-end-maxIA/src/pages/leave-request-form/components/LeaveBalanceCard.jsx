import React from 'react';
import Icon from '../../../components/AppIcon';

const LeaveBalanceCard = ({ balances }) => {
  return (
    <div className="card bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <div className="flex items-start gap-3 md:gap-4">
        <div className="p-2 md:p-3 bg-primary/10 rounded-lg">
          <Icon name="Calendar" size={24} className="text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4">
            Solde de Congés Disponibles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {balances?.map((balance, index) => (
              <div key={index} className="flex flex-col gap-1">
                <span className="text-xs md:text-sm text-muted-foreground">
                  {balance?.type}
                </span>
                <span className="text-xl md:text-2xl font-bold text-primary">
                  {balance?.days} jours
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveBalanceCard;