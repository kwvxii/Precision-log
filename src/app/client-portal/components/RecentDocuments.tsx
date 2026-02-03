import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Document {
  id: number;
  name: string;
  type: 'invoice' | 'bol' | 'pod' | 'customs';
  date: string;
  size: string;
  shipmentId: string;
}

interface RecentDocumentsProps {
  documents: Document[];
  onDownload: (documentId: number) => void;
}

const RecentDocuments = ({ documents, onDownload }: RecentDocumentsProps) => {
  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'invoice':
        return 'DocumentTextIcon';
      case 'bol':
        return 'ClipboardDocumentListIcon';
      case 'pod':
        return 'DocumentCheckIcon';
      case 'customs':
        return 'ShieldCheckIcon';
      default:
        return 'DocumentIcon';
    }
  };

  const getDocumentColor = (type: string) => {
    switch (type) {
      case 'invoice':
        return 'text-secondary';
      case 'bol':
        return 'text-accent';
      case 'pod':
        return 'text-success';
      case 'customs':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const getDocumentLabel = (type: string) => {
    switch (type) {
      case 'invoice':
        return 'Invoice';
      case 'bol':
        return 'Bill of Lading';
      case 'pod':
        return 'Proof of Delivery';
      case 'customs':
        return 'Customs Document';
      default:
        return 'Document';
    }
  };

  return (
    <div className="bg-card rounded-lg shadow-sm border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-primary">
            Recent Documents
          </h2>
          <button className="text-sm font-medium text-secondary hover:text-secondary/80 transition-colors duration-200">
            View All
          </button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="p-4 hover:bg-muted/30 transition-colors duration-200"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center space-x-4 flex-1 min-w-0">
                <div className={`flex-shrink-0 ${getDocumentColor(doc.type)}`}>
                  <Icon name={getDocumentIcon(doc.type) as any} size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-primary truncate">
                    {doc.name}
                  </p>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {getDocumentLabel(doc.type)}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {doc.date}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {doc.size}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onDownload(doc.id)}
                className="flex-shrink-0 p-2 text-secondary hover:bg-secondary/10 rounded-md transition-colors duration-200"
                aria-label={`Download ${doc.name}`}
              >
                <Icon name="ArrowDownTrayIcon" size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentDocuments;