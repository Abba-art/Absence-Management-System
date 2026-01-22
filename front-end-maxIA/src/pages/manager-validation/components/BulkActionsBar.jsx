import React from 'react';

import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ selectedCount, onApproveAll, onRejectAll, onClearSelection }) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] animate-scale-in">
      <div className="bg-card border border-border rounded-xl shadow-xl p-4 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-semibold text-primary">{selectedCount}</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {selectedCount} demande{selectedCount > 1 ? 's' : ''} sélectionnée{selectedCount > 1 ? 's' : ''}
          </span>
        </div>

        <div className="h-6 w-px bg-border" />

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRejectAll}
            iconName="X"
            iconPosition="left"
            className="text-error hover:bg-error/10 border-error/20"
          >
            Refuser tout
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={onApproveAll}
            iconName="Check"
            iconPosition="left"
            className="bg-success hover:bg-success/90 text-white"
          >
            Valider tout
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearSelection}
            iconName="X"
          />
        </div>
      </div>
    </div>
  );
};

export default BulkActionsBar;