import React from 'react';
import Icon from '../../../components/AppIcon';
import StatusIndicator from '../../../components/ui/StatusIndicator';

const UpcomingLeaveCard = ({ upcomingLeaves }) => {
  if (upcomingLeaves?.length === 0) {
    return (
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-accent/10">
            <Icon name="CalendarCheck" size={20} className="text-accent" />
          </div>
          <h2 className="text-lg md:text-xl font-semibold text-foreground">
            Congés à venir
          </h2>
        </div>
        <div className="text-center py-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-3">
            <Icon name="Calendar" size={24} className="text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">
            Aucun congé prévu prochainement
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-accent/10">
          <Icon name="CalendarCheck" size={20} className="text-accent" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-foreground">
            Congés à venir
          </h2>
          <p className="text-xs text-muted-foreground">
            {upcomingLeaves?.length} congé{upcomingLeaves?.length > 1 ? 's' : ''} planifié{upcomingLeaves?.length > 1 ? 's' : ''}
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {upcomingLeaves?.map((leave) => (
          <div 
            key={leave?.id}
            className="p-4 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-smooth"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon 
                  name={leave?.type === 'Congé payé' ? 'Palmtree' : 'Stethoscope'} 
                  size={18} 
                  className="text-accent" 
                />
                <span className="text-sm font-semibold text-foreground">
                  {leave?.type}
                </span>
              </div>
              <StatusIndicator status={leave?.status} size="sm" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Calendar" size={14} className="text-muted-foreground" />
                <span className="text-foreground">
                  {leave?.startDate} - {leave?.endDate}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Icon name="Clock" size={14} className="text-muted-foreground" />
                <span className="text-foreground">
                  {leave?.duration} jour{leave?.duration > 1 ? 's' : ''}
                </span>
              </div>
              {leave?.daysUntil !== undefined && (
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Timer" size={14} className="text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Dans {leave?.daysUntil} jour{leave?.daysUntil > 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingLeaveCard;