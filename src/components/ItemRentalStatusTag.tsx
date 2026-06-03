import {Tag} from "antd";
import {
    CheckCircleOutlined,
    CloseCircleOutlined,
    ClockCircleOutlined,
    InboxOutlined,
    QuestionCircleOutlined,
    SendOutlined,
    StopOutlined,
} from "@ant-design/icons";
import type {RentalStatus} from "../hooks/api/useRentals.ts";

export interface ItemRentalStatusTagProps {
    status: RentalStatus
}

export default function ItemRentalStatusTag({status}: ItemRentalStatusTagProps) {
    switch (status) {
        case 'PENDING':
            return <Tag color="gold" icon={<ClockCircleOutlined />} variant="outlined">pending</Tag>
        case 'SENT':
            return <Tag color="blue" icon={<SendOutlined />} variant="outlined">sent</Tag>
        case 'DELIVERED':
            return <Tag color="green" icon={<InboxOutlined />} variant="outlined">delivered</Tag>
        case 'RETURNED':
            return <Tag color="default" icon={<CheckCircleOutlined />} variant="outlined">returned</Tag>
        case 'CANCELLED':
            return <Tag color="orange" icon={<StopOutlined />} variant="outlined">cancelled</Tag>
        case 'LOST':
            return <Tag color="red" icon={<CloseCircleOutlined />} variant="outlined">lost</Tag>
        default:
            return <Tag color="red" icon={<QuestionCircleOutlined />} variant="outlined">unknown</Tag>
    }
}
