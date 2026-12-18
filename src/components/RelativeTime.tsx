import React from 'react';
import TimeAgo from 'react-timeago-i18n';

export interface RelativeTimeProps {
  timestamp: Date | string | number;
  locale?: string;
  component?: React.ElementType;
  className?: string;
}

const RelativeTime: React.FC<RelativeTimeProps> = ({
  timestamp,
  locale = 'de',
  component: Component = 'span',
  className,
}) => {
  if (!timestamp) return null;

  const date =
    typeof timestamp === 'string' || typeof timestamp === 'number'
      ? new Date(timestamp)
      : timestamp;

  return (
    <Component className={className}>
      <TimeAgo date={date} locale={locale} />
    </Component>
  );
};

export default RelativeTime;
