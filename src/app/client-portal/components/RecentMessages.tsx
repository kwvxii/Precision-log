import React from 'react';

import AppImage from '@/components/ui/AppImage';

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

interface RecentMessagesProps {
  messages: Message[];
  onMessageClick: (messageId: number) => void;
}

const RecentMessages = ({ messages, onMessageClick }: RecentMessagesProps) => {
  return (
    <div className="bg-card rounded-lg shadow-sm border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-bold text-primary">
            Recent Messages
          </h2>
          <button className="text-sm font-medium text-secondary hover:text-secondary/80 transition-colors duration-200">
            View All
          </button>
        </div>
      </div>
      <div className="divide-y divide-border">
        {messages.map((message) => (
          <button
            key={message.id}
            onClick={() => onMessageClick(message.id)}
            className={`w-full p-4 hover:bg-muted/30 transition-colors duration-200 text-left ${
              !message.isRead ? 'bg-secondary/5' : ''
            }`}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <AppImage
                    src={message.avatar}
                    alt={message.avatarAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium truncate ${
                        !message.isRead ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    >
                      {message.sender}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {message.senderRole}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {message.timestamp}
                    </span>
                    {!message.isRead && (
                      <div className="w-2 h-2 bg-secondary rounded-full" />
                    )}
                  </div>
                </div>
                <p
                  className={`text-sm mb-1 truncate ${
                    !message.isRead
                      ? 'text-primary font-medium' :'text-muted-foreground'
                  }`}
                >
                  {message.subject}
                </p>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {message.preview}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentMessages;