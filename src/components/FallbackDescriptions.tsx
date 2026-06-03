import type {ReactNode} from 'react';
import {Descriptions, type DescriptionsProps} from 'antd';

export interface FallbackDescriptionsItem {
    key?: string;
    label: ReactNode;
    value: ReactNode;
    placeholder?: ReactNode;
}

interface Props extends Omit<DescriptionsProps, 'items' | 'children'> {
    items: FallbackDescriptionsItem[];
    defaultPlaceholder?: ReactNode;
}

export default function FallbackDescriptions({items, defaultPlaceholder = '—', ...rest}: Props) {
    return (
        <Descriptions
            {...rest}
            items={items.map(({key, label, value, placeholder}) => ({
                key,
                label,
                children: value || placeholder || defaultPlaceholder,
            }))}
        />
    );
}
