import type {NotificationInstance} from 'antd/es/notification/interface';

export interface NotifyArgs {
    title: string
    description?: string
}

let api: NotificationInstance | null = null;

export function setNotificationApi(instance: NotificationInstance) {
    api = instance;
}

function fire(level: 'success' | 'info' | 'warning' | 'error', {title, description}: NotifyArgs) {
    if (!api) {
        console.warn(`[notify.${level}] no notification api yet:`, title, description);
        return;
    }
    api[level]({message: title, description});
}

export const notify = {
    success: (args: NotifyArgs) => fire('success', args),
    info: (args: NotifyArgs) => fire('info', args),
    warning: (args: NotifyArgs) => fire('warning', args),
    error: (args: NotifyArgs) => fire('error', args),
};
