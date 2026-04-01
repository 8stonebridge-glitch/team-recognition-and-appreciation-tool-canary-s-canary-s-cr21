import React from 'react';
import { Badge } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status to display in the badge.
   */
  status: 'pending' | 'approved' | 'rejected';
}

/**
 * StatusBadge component for displaying the status of a shoutout.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns A Badge component with the appropriate status label.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let color: string;

  switch (status) {
    case 'approved':
      color = 'green';
      break;
    case 'rejected':
      color = 'red';
      break;
    case 'pending':
    default:
      color = 'yellow';
      break;
  }

  return <Badge color={color}>{status}</Badge>;
};

export default StatusBadge;
