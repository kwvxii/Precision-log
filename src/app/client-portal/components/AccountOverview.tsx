import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface AccountInfo {
  companyName: string;
  accountNumber: string;
  accountManager: string;
  memberSince: string;
  accountStatus: 'active' | 'pending' | 'suspended';
}

interface AccountOverviewProps {
  accountInfo: AccountInfo;
}

const AccountOverview = ({ accountInfo }: AccountOverviewProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success';
      case 'pending':
        return 'bg-warning/10 text-warning';
      case 'suspended':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-2xl font-heading font-bold text-primary mb-1">
            {accountInfo.companyName}
          </h2>
          <p className="text-sm text-muted-foreground">
            Account #{accountInfo.accountNumber}
          </p>
        </div>
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(
            accountInfo.accountStatus
          )}`}
        >
          {accountInfo.accountStatus}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 p-2 bg-secondary/10 rounded-lg">
            <Icon name="UserIcon" size={20} className="text-secondary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              Account Manager
            </p>
            <p className="text-sm font-medium text-primary">
              {accountInfo.accountManager}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 p-2 bg-accent/10 rounded-lg">
            <Icon name="CalendarIcon" size={20} className="text-accent" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Member Since</p>
            <p className="text-sm font-medium text-primary">
              {accountInfo.memberSince}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountOverview;