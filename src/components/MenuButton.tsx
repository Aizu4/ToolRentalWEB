import {Button} from 'antd';
import type {ReactNode} from 'react';

interface MenuButtonProps {
    icon?: ReactNode
    onClick: () => void
    children: ReactNode
    active?: boolean
    visible?: boolean | null
}

export default function MenuButton({icon, onClick, children, active, visible = true}: MenuButtonProps) {
    if (!visible) return;

    return (
        <Button
            type="text"
            size="large"
            icon={icon}
            onClick={onClick}
            className={active
                ? 'text-white! bg-white/15! w-full justify-start!'
                : 'text-white/65! w-full justify-start!'}
        >
            {children}
        </Button>
    );
}
