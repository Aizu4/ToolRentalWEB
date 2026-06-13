import type {ReactNode} from 'react';
import {
    CheckCircleOutlined,
    ClockCircleOutlined,
    CloseCircleOutlined,
    InboxOutlined,
    SendOutlined,
    StopOutlined,
} from '@ant-design/icons';
import type {RentalStatus} from '../hooks/api/useRentals';

interface RentalStatusMeta {
    color: string;
    timelineColor: string;
    chartColor: string;
    label: string;
    icon: ReactNode;
}

export const RENTAL_STATUS_META: Record<RentalStatus, RentalStatusMeta> = {
    PENDING:   {color: 'gold',    timelineColor: 'gold',   chartColor: '#faad14', label: 'pending',   icon: <ClockCircleOutlined/>},
    SENT:      {color: 'blue',    timelineColor: 'blue',   chartColor: '#1677ff', label: 'sent',      icon: <SendOutlined/>},
    DELIVERED: {color: 'green',   timelineColor: 'green',  chartColor: '#52c41a', label: 'delivered', icon: <InboxOutlined/>},
    RETURNED:  {color: 'default', timelineColor: 'gray',   chartColor: '#8c8c8c', label: 'returned',  icon: <CheckCircleOutlined/>},
    CANCELLED: {color: 'orange',  timelineColor: 'orange', chartColor: '#fa8c16', label: 'cancelled', icon: <StopOutlined/>},
    LOST:      {color: 'red',     timelineColor: 'red',    chartColor: '#f5222d', label: 'lost',      icon: <CloseCircleOutlined/>},
};

export const ALL_RENTAL_STATUSES: RentalStatus[] = ['PENDING', 'SENT', 'DELIVERED', 'RETURNED', 'CANCELLED', 'LOST'];
export const DESTRUCTIVE_RENTAL_STATUSES: RentalStatus[] = ['CANCELLED', 'LOST'];
export const TERMINAL_RENTAL_STATUSES: RentalStatus[] = ['RETURNED', 'CANCELLED', 'LOST'];
