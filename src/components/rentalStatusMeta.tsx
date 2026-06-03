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
    label: string;
    icon: ReactNode;
}

export const RENTAL_STATUS_META: Record<RentalStatus, RentalStatusMeta> = {
    PENDING:   {color: 'gold',    timelineColor: 'gold',   label: 'pending',   icon: <ClockCircleOutlined/>},
    SENT:      {color: 'blue',    timelineColor: 'blue',   label: 'sent',      icon: <SendOutlined/>},
    DELIVERED: {color: 'green',   timelineColor: 'green',  label: 'delivered', icon: <InboxOutlined/>},
    RETURNED:  {color: 'default', timelineColor: 'gray',   label: 'returned',  icon: <CheckCircleOutlined/>},
    CANCELLED: {color: 'orange',  timelineColor: 'orange', label: 'cancelled', icon: <StopOutlined/>},
    LOST:      {color: 'red',     timelineColor: 'red',    label: 'lost',      icon: <CloseCircleOutlined/>},
};

export const ALL_RENTAL_STATUSES: RentalStatus[] = ['PENDING', 'SENT', 'DELIVERED', 'RETURNED', 'CANCELLED', 'LOST'];
export const DESTRUCTIVE_RENTAL_STATUSES: RentalStatus[] = ['CANCELLED', 'LOST'];
export const TERMINAL_RENTAL_STATUSES: RentalStatus[] = ['RETURNED', 'CANCELLED', 'LOST'];
