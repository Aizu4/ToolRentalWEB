import {useEffect, useState} from 'react';
import {App, Button, Form, Input, Modal, Typography} from 'antd';
import {Navigate, useNavigate, useParams} from 'react-router-dom';
import {useUsers, formatRole, type UserProfile} from '../../hooks/api/useUsers.ts';
import {useAuthContext} from '../../context/useAuthContext.ts';
import FallbackDescriptions from '../../components/FallbackDescriptions.tsx';

export default function UserDetailsPage() {
    const {id} = useParams<{id: string}>();
    const {fetchMe, fetchOne, suspend, unsuspend} = useUsers();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [suspendOpen, setSuspendOpen] = useState(false);
    const [suspendForm] = Form.useForm<{reason?: string}>();
    const navigate = useNavigate();
    const {currentUser, isAdmin} = useAuthContext();
    const {modal} = App.useApp();

    useEffect(() => {
        const load = id ? fetchOne(Number(id)) : fetchMe();
        load.then(setProfile);
    }, [fetchMe, fetchOne, id]);

    if (!currentUser) return <Navigate to="/login" replace/>;
    if (id && !isAdmin) return <Navigate to="/profile" replace/>;
    if (!profile) return null;

    const {firstName, lastName, email, phoneNumber, address} = profile;
    const editPath = id ? `/users/${id}/edit` : '/profile/edit';
    const title = id ? `${profile.username}'s Profile` : 'My Profile';

    const streetNumberLine = [address?.streetNumber, address?.apartment].filter(Boolean).join('/');
    const streetLine = [address?.streetName, streetNumberLine].filter(Boolean).join(' ');

    return (
        <div className="flex flex-col gap-4">
            <Typography.Title>{title}</Typography.Title>
            <FallbackDescriptions title="Personal Info" bordered column={1} items={[
                {label: 'First Name', value: firstName},
                {label: 'Last Name', value: lastName},
                {label: 'Username', value: profile.username},
                {label: 'Role', value: formatRole(profile.role)},
                {label: 'Email', value: email},
                {label: 'Phone', value: phoneNumber},
                ...(profile.role === 'SUSPENDED'
                    ? [{label: 'Suspension Reason', value: profile.suspensionReason}]
                    : []),
            ]}/>
            <FallbackDescriptions title="Address" bordered column={1} items={[
                {label: 'Country', value: address?.country},
                {label: 'City', value: address?.city},
                {label: 'Street', value: streetLine},
                {label: 'Postal Code', value: address?.postalCode},
            ]}/>
            <div className="flex gap-2">
                <Button onClick={() => navigate(editPath)}>Edit Profile</Button>
                {isAdmin && id && profile.role !== 'ADMIN' && (
                    profile.role === 'SUSPENDED'
                        ? <Button onClick={() => modal.confirm({
                            title: `Unsuspend ${profile.username}?`,
                            content: 'They will regain customer access immediately.',
                            okText: 'Unsuspend',
                            onOk: () => unsuspend(Number(id)).then(setProfile),
                        })}>Unsuspend</Button>
                        : <Button danger onClick={() => { suspendForm.resetFields(); setSuspendOpen(true); }}>Suspend</Button>
                )}
            </div>
            <Modal
                title={`Suspend ${profile.username}`}
                open={suspendOpen}
                okText="Suspend"
                okButtonProps={{danger: true}}
                onCancel={() => setSuspendOpen(false)}
                onOk={async () => {
                    const {reason} = await suspendForm.validateFields();
                    const updated = await suspend(Number(id), reason);
                    setProfile(updated);
                    setSuspendOpen(false);
                }}
            >
                <Form form={suspendForm} layout="vertical">
                    <Form.Item name="reason" label="Reason (optional)">
                        <Input.TextArea rows={3} placeholder="Why are you suspending this user?"/>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
