import {
    LoginOutlined,
    LogoutOutlined,
    ScheduleOutlined,
    SolutionOutlined,
    TeamOutlined,
    UnorderedListOutlined,
    UserAddOutlined,
    UserOutlined,
} from '@ant-design/icons';
import {Layout, Typography} from 'antd';
import {useLocation, useNavigate} from 'react-router-dom';
import {useAuthContext} from '../context/useAuthContext.ts';
import MenuButton from './MenuButton.tsx';

export default function MenuSider() {
    const navigate = useNavigate();
    const {pathname} = useLocation();
    const {currentUser, isAdmin, logout} = useAuthContext();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <Layout.Sider className="sticky top-0 h-screen overflow-auto">
            <div className="flex flex-col h-full">
                <Typography.Title level={4} className="text-white! px-4 py-4 mb-0!">Tool Rental</Typography.Title>
                <MenuButton
                    icon={<UnorderedListOutlined/>}
                    onClick={() => navigate('/items')}
                    active={pathname === '/items'}
                >
                    Items
                </MenuButton>
                <MenuButton
                    icon={<TeamOutlined/>}
                    onClick={() => navigate('/users')}
                    active={pathname === '/users'}
                    visible={isAdmin}
                >
                    Users
                </MenuButton>
                <MenuButton
                    icon={<SolutionOutlined/>}
                    onClick={() => navigate('/rentals')}
                    active={pathname === '/rentals'}
                    visible={isAdmin}
                >
                    Rentals
                </MenuButton>
                <MenuButton
                    icon={<UserOutlined/>}
                    onClick={() => navigate('/profile')}
                    active={pathname === '/profile'}
                    visible={!!currentUser}
                >
                    My Profile
                </MenuButton>
                <MenuButton
                    icon={<ScheduleOutlined/>}
                    onClick={() => navigate('/profile/rentals')}
                    active={pathname === '/profile/rentals'}
                    visible={!!currentUser}
                >
                    My Rentals
                </MenuButton>
                <div className="flex-1"/>
                {currentUser ? `You are logged in as ${currentUser?.username}` : 'Anonymous browsing'}
                <MenuButton
                    icon={<LogoutOutlined/>}
                    onClick={handleLogout}
                    visible={!!currentUser}
                >
                    Logout
                </MenuButton>
                <MenuButton
                    icon={<LoginOutlined/>}
                    onClick={() => navigate('/login')}
                    visible={!currentUser}
                >
                    Log In
                </MenuButton>
                <MenuButton
                    icon={<UserAddOutlined/>}
                    onClick={() => navigate('/register')}
                    visible={!currentUser}
                >
                    Register
                </MenuButton>
            </div>
        </Layout.Sider>
    );
}
