import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface QuickAction {
  id: number;
  label: string;
  icon: string;
  description: string;
  color: string;
}

interface QuickActionsProps {
  actions: QuickAction[];
  onActionClick: (actionId: number) => void;
}

const QuickActions = ({ actions, onActionClick }: QuickActionsProps) => {
  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6">
      <h2 className="text-xl font-heading font-bold text-primary mb-6">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => onActionClick(action.id)}
            className="flex items-start space-x-4 p-4 rounded-lg border border-border hover:border-secondary hover:bg-muted/30 transition-all duration-300 text-left group"
          >
            <div className={`flex-shrink-0 p-3 rounded-lg ${action.color}`}>
              <Icon
                name={action.icon as any}
                size={24}
                className="text-white"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold text-primary mb-1 group-hover:text-secondary transition-colors duration-200">
                {action.label}
              </p>
              <p className="text-xs text-muted-foreground line-clamp-2">
                {action.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;