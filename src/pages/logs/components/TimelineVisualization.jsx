import React from 'react';
import Icon from '../../../components/AppIcon';

const TimelineVisualization = ({ events }) => {
  const getEventIcon = (type) => {
    const icons = {
      SCAN: 'Scan',
      VERIFY: 'CheckCircle',
      MARK_STOLEN: 'AlertTriangle',
      UNBLOCK: 'Unlock',
      BLOCK: 'Lock',
      REGISTER: 'Plus',
      ALERT: 'Bell'
    };
    return icons?.[type] || 'Activity';
  };

  const getEventColor = (type) => {
    const colors = {
      SCAN: 'bg-secondary/10 text-secondary border-secondary',
      VERIFY: 'bg-success/10 text-success border-success',
      MARK_STOLEN: 'bg-error/10 text-error border-error',
      UNBLOCK: 'bg-success/10 text-success border-success',
      BLOCK: 'bg-warning/10 text-warning border-warning',
      REGISTER: 'bg-primary/10 text-primary border-primary',
      ALERT: 'bg-error/10 text-error border-error'
    };
    return colors?.[type] || 'bg-muted text-muted-foreground border-border';
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-card rounded-lg shadow-warm p-4 md:p-6">
      <h3 className="font-caption font-semibold text-foreground text-base md:text-lg mb-4 flex items-center gap-2">
        <Icon name="Clock" size={20} />
        Activity Timeline
      </h3>
      <div className="relative">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-border" />

        <div className="space-y-6">
          {events?.map((event, index) => (
            <div key={event?.id} className="relative flex gap-4 md:gap-6">
              <div className={`flex-shrink-0 w-8 h-8 md:w-10 md:h-10 rounded-full border-2 flex items-center justify-center z-10 ${getEventColor(event?.type)}`}>
                <Icon name={getEventIcon(event?.type)} size={16} />
              </div>

              <div className="flex-1 pb-6">
                <div className="bg-muted/30 rounded-lg p-3 md:p-4">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h4 className="font-caption font-semibold text-foreground text-sm md:text-base">
                      {event?.title}
                    </h4>
                    <span className="caption text-muted-foreground whitespace-nowrap">
                      {formatTime(event?.timestamp)}
                    </span>
                  </div>

                  <p className="text-sm text-foreground mb-3">{event?.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {event?.device && (
                      <div className="flex items-center gap-2">
                        <Icon name="Laptop" size={14} className="text-muted-foreground" />
                        <span className="text-muted-foreground">Device:</span>
                        <span className="text-foreground font-medium">{event?.device}</span>
                      </div>
                    )}
                    {event?.user && (
                      <div className="flex items-center gap-2">
                        <Icon name="User" size={14} className="text-muted-foreground" />
                        <span className="text-muted-foreground">User:</span>
                        <span className="text-foreground font-medium">{event?.user}</span>
                      </div>
                    )}
                    {event?.location && (
                      <div className="flex items-center gap-2">
                        <Icon name="MapPin" size={14} className="text-muted-foreground" />
                        <span className="text-muted-foreground">Location:</span>
                        <span className="text-foreground font-medium">{event?.location}</span>
                      </div>
                    )}
                    {event?.status && (
                      <div className="flex items-center gap-2">
                        <Icon name="Info" size={14} className="text-muted-foreground" />
                        <span className="text-muted-foreground">Status:</span>
                        <span className={`font-medium ${
                          event?.status === 'VERIFIED' ? 'text-success' : 
                          event?.status === 'FAILED'? 'text-error' : 'text-foreground'
                        }`}>
                          {event?.status}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineVisualization;