import {
    BarChartOutlined,
    LoginOutlined,
    LogoutOutlined,
    ScheduleOutlined,
    SolutionOutlined,
    TeamOutlined,
    UnorderedListOutlined,
    UserAddOutlined,
    UserOutlined,
} from '@ant-design/icons';
import {Divider, Layout, Typography} from 'antd';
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
        <Layout.Sider className="sticky! top-0 h-screen overflow-auto">
            <div className="flex flex-col h-full">
                <Typography.Title level={4} className="text-white! px-4 py-4 mb-0!">Tool Rental</Typography.Title>
                <MenuButton
                    icon={<UnorderedListOutlined/>}
                    onClick={() => navigate('/items')}
                    active={pathname === '/items'}
                >
                    Browse Items
                </MenuButton>
                <MenuButton
                    icon={<ScheduleOutlined/>}
                    onClick={() => navigate('/rentals')}
                    active={pathname === '/rentals'}
                    visible={!!currentUser}
                >
                    My Rentals
                </MenuButton>
                <MenuButton
                    icon={<UserOutlined/>}
                    onClick={() => navigate('/profile')}
                    active={pathname === '/profile'}
                    visible={!!currentUser}
                >
                    My Profile
                </MenuButton>
                <Divider/>
                <MenuButton
                    icon={<UnorderedListOutlined/>}
                    onClick={() => navigate('/admin/items')}
                    active={pathname === ('/admin/items')}
                    visible={isAdmin}
                >
                    Items
                </MenuButton>
                <MenuButton
                    icon={<TeamOutlined/>}
                    onClick={() => navigate('/admin/users')}
                    active={pathname === '/admin/users'}
                    visible={isAdmin}
                >
                    Users
                </MenuButton>
                <MenuButton
                    icon={<SolutionOutlined/>}
                    onClick={() => navigate('/admin/rentals')}
                    active={pathname === '/admin/rentals'}
                    visible={isAdmin}
                >
                    Rentals
                </MenuButton>
                <MenuButton
                    icon={<BarChartOutlined/>}
                    onClick={() => navigate('/admin/statistics')}
                    active={pathname === '/admin/statistics'}
                    visible={isAdmin}
                >
                    Statistics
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
