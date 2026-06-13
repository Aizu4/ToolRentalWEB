import {Badge, Button, Checkbox, Dropdown} from 'antd';
import {DownOutlined} from '@ant-design/icons';
import type {RentalStatus} from '../hooks/api/useRentals';
import {ALL_RENTAL_STATUSES, RENTAL_STATUS_META} from './rentalStatusMeta.tsx';

interface RentalStatusFilterProps {
    value: RentalStatus[];
    onChange: (next: RentalStatus[]) => void;
}

export default function RentalStatusFilter({value, onChange}: RentalStatusFilterProps) {
    const dropdownRender = () => (
        <div className="bg-zinc-800 rounded-md shadow-lg p-3 flex flex-col gap-2 min-w-40">
            <Checkbox.Group
                value={value}
                onChange={v => onChange(v as RentalStatus[])}
                className="flex flex-col gap-1!"
                options={ALL_RENTAL_STATUSES.map(s => ({
                    label: RENTAL_STATUS_META[s].label,
                    value: s,
                }))}
            />
            {value.length > 0 && (
                <Button size="small" type="text" onClick={() => onChange([])}>Clear</Button>
            )}
        </div>
    );

    return (
        <Dropdown popupRender={dropdownRender} trigger={['click']}>
            <Button>
                <Badge count={value.length} size="small" offset={[6, -2]}>
                    Status
                </Badge>
                <DownOutlined/>
            </Button>
        </Dropdown>
    );
}
