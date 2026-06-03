import {useEffect} from 'react';
import {App} from 'antd';
import {setNotificationApi} from '../notifications.ts';

export default function NotificationBridge() {
    const {notification} = App.useApp();
    useEffect(() => {
        setNotificationApi(notification);
    }, [notification]);
    return null;
}
