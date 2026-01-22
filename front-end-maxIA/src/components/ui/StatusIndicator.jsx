import React from 'react';
import Icon from '../AppIcon';

const StatusIndicator = ({ status, size = 'default' }) => {
  const statusConfig = {
    'En attente': {
      className: 'pending',
      icon: 'Clock',
      label: 'En attente',
    },
    'Validée': {
      className: 'approved',
      icon: 'CheckCircle2',
      label: 'Validée',
    },
    'Refusée': {
      className: 'rejected',
      icon: 'XCircle',
      label: 'Refusée',
    },
    'pending': {
      className: 'pending',
      icon: 'Clock',
      label: 'En attente',
    },
    'approved': {
      className: 'approved',
      icon: 'CheckCircle2',
      label: 'Validée',
    },
    'rejected': {
      className: 'rejected',
      icon: 'XCircle',
      label: 'Refusée',
    },
  };

  const config = statusConfig?.[status] || statusConfig?.['pending'];
  
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    default: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2',
  };

  const iconSizes = {
    sm: 14,
    default: 16,
    lg: 18,
  };

  return (
    <span className={`status-indicator ${config?.className} ${sizeClasses?.[size]}`}>
      <Icon name={config?.icon} size={iconSizes?.[size]} />
      <span>{config?.label}</span>
    </span>
  );
};

export default StatusIndicator;