import {App, Dropdown, type MenuProps} from 'antd';
import {useState} from 'react';
import ItemRentalStatusTag from './ItemRentalStatusTag.tsx';
import type {RentalStatus} from '../hooks/api/useRentals.ts';

const ALL_STATUSES: RentalStatus[] = ['PENDING', 'SENT', 'DELIVERED', 'RETURNED', 'CANCELLED', 'LOST'];
const DESTRUCTIVE: RentalStatus[] = ['CANCELLED', 'LOST'];
const TERMINAL: RentalStatus[] = ['RETURNED', 'CANCELLED', 'LOST'];

interface Props {
    status: RentalStatus
    onChange: (next: RentalStatus) => Promise<void>
}

export default function RentalStatusDropdown({status, onChange}: Props) {
    const {modal} = App.useApp();
    const [loading, setLoading] = useState(false);

    const apply = async (next: RentalStatus) => {
        setLoading(true);
        try {
            await onChange(next);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (next: RentalStatus) => {
        if (next === status) return;
        if (DESTRUCTIVE.includes(next)) {
            modal.confirm({
                title: `Mark rental as ${next.toLowerCase()}?`,
                content: 'This will free up the rented amount and cannot be undone from the list view.',
                okText: 'Confirm',
                okButtonProps: {danger: true},
                onOk: () => apply(next),
            });
        } else {
            void apply(next);
        }
    };

    const items: MenuProps['items'] = ALL_STATUSES
        .filter(s => s !== status)
        .map(s => ({
            key: s,
            label: <ItemRentalStatusTag status={s} />,
            danger: DESTRUCTIVE.includes(s),
            onClick: () => handleSelect(s),
        }));

    return (
        <Dropdown menu={{items}} trigger={['click']} disabled={loading || TERMINAL.includes(status)}>
            <a onClick={e => e.preventDefault()} className="cursor-pointer">
                <ItemRentalStatusTag status={status} />
            </a>
        </Dropdown>
    );
}
