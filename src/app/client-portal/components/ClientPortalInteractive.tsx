'use client';

import React, { useState, useEffect } from 'react';
import DashboardStats from './DashboardStats';
import ActiveShipments from './ActiveShipments';
import RecentDocuments from './RecentDocuments';
import QuickActions from './QuickActions';
import ShippingAnalytics from './ShippingAnalytics';
import RecentMessages from './RecentMessages';
import AccountOverview from './AccountOverview';

interface StatCard {
  id: number;
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
  color: string;
}

interface Shipment {
  id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  status: 'in-transit' | 'delivered' | 'pending' | 'delayed';
  progress: number;
  estimatedDelivery: string;
  carrier: string;
}

interface Document {
  id: number;
  name: string;
  type: 'invoice' | 'bol' | 'pod' | 'customs';
  date: string;
  size: string;
  shipmentId: string;
}

interface QuickAction {
  id: number;
  label: string;
  icon: string;
  description: string;
  color: string;
}

interface AnalyticsData {
  month: string;
  shipments: number;
  cost: number;
}

interface Message {
  id: number;
  sender: string;
  senderRole: string;
  subject: string;
  preview: string;
  timestamp: string;
  isRead: boolean;
  avatar: string;
  avatarAlt: string;
}

interface AccountInfo {
  companyName: string;
  accountNumber: string;
  accountManager: string;
  memberSince: string;
  accountStatus: 'active' | 'pending' | 'suspended';
}

const ClientPortalInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const accountInfo: AccountInfo = {
    companyName: 'TechCorp Industries',
    accountNumber: 'ACC-2024-8756',
    accountManager: 'Sarah Mitchell',
    memberSince: 'January 2022',
    accountStatus: 'active'
  };

  const statsData: StatCard[] = [
  {
    id: 1,
    label: 'Active Shipments',
    value: '24',
    change: '+12%',
    trend: 'up',
    icon: 'TruckIcon',
    color: 'bg-secondary'
  },
  {
    id: 2,
    label: 'On-Time Delivery',
    value: '98.5%',
    change: '+2.3%',
    trend: 'up',
    icon: 'CheckCircleIcon',
    color: 'bg-success'
  },
  {
    id: 3,
    label: 'Monthly Spend',
    value: '$45,280',
    change: '-5.2%',
    trend: 'down',
    icon: 'CurrencyDollarIcon',
    color: 'bg-accent'
  },
  {
    id: 4,
    label: 'Cost Savings',
    value: '$8,450',
    change: '+18%',
    trend: 'up',
    icon: 'ArrowTrendingDownIcon',
    color: 'bg-primary'
  }];


  const shipmentsData: Shipment[] = [
  {
    id: '1',
    trackingNumber: 'TRK-2026-001234',
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    status: 'in-transit',
    progress: 65,
    estimatedDelivery: 'Jan 31, 2026',
    carrier: 'FedEx Freight'
  },
  {
    id: '2',
    trackingNumber: 'TRK-2026-001235',
    origin: 'Chicago, IL',
    destination: 'Miami, FL',
    status: 'in-transit',
    progress: 42,
    estimatedDelivery: 'Feb 02, 2026',
    carrier: 'UPS Freight'
  },
  {
    id: '3',
    trackingNumber: 'TRK-2026-001236',
    origin: 'Seattle, WA',
    destination: 'Boston, MA',
    status: 'pending',
    progress: 15,
    estimatedDelivery: 'Feb 05, 2026',
    carrier: 'XPO Logistics'
  }];


  const documentsData: Document[] = [
  {
    id: 1,
    name: 'Invoice_JAN2026_001234.pdf',
    type: 'invoice',
    date: 'Jan 28, 2026',
    size: '245 KB',
    shipmentId: 'TRK-2026-001234'
  },
  {
    id: 2,
    name: 'BOL_Shipment_001235.pdf',
    type: 'bol',
    date: 'Jan 27, 2026',
    size: '189 KB',
    shipmentId: 'TRK-2026-001235'
  },
  {
    id: 3,
    name: 'POD_Delivery_001230.pdf',
    type: 'pod',
    date: 'Jan 26, 2026',
    size: '312 KB',
    shipmentId: 'TRK-2026-001230'
  },
  {
    id: 4,
    name: 'Customs_Declaration_001236.pdf',
    type: 'customs',
    date: 'Jan 25, 2026',
    size: '428 KB',
    shipmentId: 'TRK-2026-001236'
  }];


  const quickActionsData: QuickAction[] = [
  {
    id: 1,
    label: 'Schedule Pickup',
    icon: 'CalendarDaysIcon',
    description: 'Book a new pickup for your shipment',
    color: 'bg-secondary'
  },
  {
    id: 2,
    label: 'Request Quote',
    icon: 'CalculatorIcon',
    description: 'Get instant pricing for new shipments',
    color: 'bg-accent'
  },
  {
    id: 3,
    label: 'View Invoices',
    icon: 'DocumentTextIcon',
    description: 'Access billing and payment history',
    color: 'bg-primary'
  },
  {
    id: 4,
    label: 'Contact Support',
    icon: 'ChatBubbleLeftRightIcon',
    description: 'Get help from our support team',
    color: 'bg-success'
  }];


  const analyticsData: AnalyticsData[] = [
  { month: 'Jul', shipments: 145, cost: 38.5 },
  { month: 'Aug', shipments: 168, cost: 42.3 },
  { month: 'Sep', shipments: 152, cost: 39.8 },
  { month: 'Oct', shipments: 189, cost: 47.2 },
  { month: 'Nov', shipments: 176, cost: 44.6 },
  { month: 'Dec', shipments: 198, cost: 49.5 },
  { month: 'Jan', shipments: 165, cost: 45.3 }];


  const messagesData: Message[] = [
  {
    id: 1,
    sender: 'Sarah Mitchell',
    senderRole: 'Account Manager',
    subject: 'Q1 2026 Performance Review',
    preview: 'Hi TechCorp team, I wanted to share your quarterly performance metrics. Your on-time delivery rate has improved significantly...',
    timestamp: '2h ago',
    isRead: false,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a9e8814c-1763296696290.png",
    avatarAlt: 'Professional woman with brown hair in business attire smiling at camera'
  },
  {
    id: 2,
    sender: 'Operations Team',
    senderRole: 'Logistics Coordinator',
    subject: 'Shipment TRK-2026-001234 Update',
    preview: 'Your shipment is currently in transit and on schedule for delivery. Expected arrival: Jan 31, 2026...',
    timestamp: '5h ago',
    isRead: false,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_170f58825-1763293612561.png",
    avatarAlt: 'Man with beard wearing blue shirt in office setting'
  },
  {
    id: 3,
    sender: 'Billing Department',
    senderRole: 'Finance Specialist',
    subject: 'January 2026 Invoice Available',
    preview: 'Your monthly invoice for January 2026 is now available in your document library. Total amount: $45,280...',
    timestamp: '1d ago',
    isRead: true,
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f02f01a9-1763299638319.png",
    avatarAlt: 'Professional woman with glasses in business casual attire'
  }];


  const handleTrackShipment = (trackingNumber: string) => {
    if (!isHydrated) return;
    alert(`Tracking details for: ${trackingNumber}\n\nThis would open a detailed tracking view with real-time updates, location history, and estimated delivery information.`);
  };

  const handleDownloadDocument = (documentId: number) => {
    if (!isHydrated) return;
    const doc = documentsData.find((d) => d.id === documentId);
    if (doc) {
      alert(`Downloading: ${doc.name}\n\nIn production, this would initiate a secure document download.`);
    }
  };

  const handleQuickAction = (actionId: number) => {
    if (!isHydrated) return;
    const action = quickActionsData.find((a) => a.id === actionId);
    if (action) {
      alert(`${action.label}\n\n${action.description}\n\nThis would navigate to the respective action page.`);
    }
  };

  const handleMessageClick = (messageId: number) => {
    if (!isHydrated) return;
    const message = messagesData.find((m) => m.id === messageId);
    if (message) {
      alert(`Opening message from: ${message.sender}\n\nSubject: ${message.subject}\n\nThis would open the full message thread.`);
    }
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-32 bg-muted rounded-lg" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) =>
              <div key={i} className="h-32 bg-muted rounded-lg" />
              )}
            </div>
            <div className="h-96 bg-muted rounded-lg" />
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-2">
              Welcome Back, TechCorp
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s what&apos;s happening with your shipments today
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>

        <AccountOverview accountInfo={accountInfo} />

        <DashboardStats stats={statsData} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ActiveShipments
              shipments={shipmentsData}
              onTrackShipment={handleTrackShipment} />

            <ShippingAnalytics data={analyticsData} />
          </div>

          <div className="space-y-6">
            <QuickActions
              actions={quickActionsData}
              onActionClick={handleQuickAction} />

            <RecentDocuments
              documents={documentsData}
              onDownload={handleDownloadDocument} />

            <RecentMessages
              messages={messagesData}
              onMessageClick={handleMessageClick} />

          </div>
        </div>
      </div>
    </div>);

};

export default ClientPortalInteractive;