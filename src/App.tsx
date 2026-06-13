import React from 'react';
import {App as AntApp, ConfigProvider, Layout, theme} from 'antd';
import NotificationBridge from './components/NotificationBridge.tsx';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import MenuSider from './components/MenuSider.tsx';
import ItemListPage from './pages/items/ItemListPage.tsx';
import ItemDetailsPage from './pages/items/ItemDetailsPage.tsx';
import ItemEditPage from './pages/items/ItemEditPage.tsx';
import ItemRentalPage from './pages/items/ItemRentalPage.tsx';
import RentalListPage from './pages/rentals/RentalListPage.tsx';
import RentalDetailsPage from './pages/rentals/RentalDetailsPage.tsx';
import UserRentalsPage from './pages/rentals/UserRentalsPage.tsx';
import LoginPage from './pages/auth/LoginPage.tsx';
import RegisterPage from './pages/auth/RegisterPage.tsx';
import UserDetailsPage from './pages/users/UserDetailsPage.tsx';
import UserEditPage from './pages/users/UserEditPage.tsx';
import UserListPage from './pages/users/UserListPage.tsx';
import StatisticsPage from './pages/admin/StatisticsPage.tsx';
import NotFoundPage from './pages/fallback/NotFoundPage.tsx';
import {AuthProvider} from './context/AuthContext.tsx';
import {useAuthContext} from './context/useAuthContext.ts';
import ProtectedRoute from './components/ProtectedRoute.tsx';
import type {ReactNode} from 'react';

interface AppRoute {
    path: string;
    element: ReactNode;
    adminOnly?: true;
}

const routes: AppRoute[] = [
    {path: '/',                          element: <Navigate to="/items" replace/>},
    {path: '/items',                     element: <ItemListPage/>},
    {path: '/items/:id',                 element: <ItemDetailsPage/>},
    {path: '/items/:id/rent',            element: <ItemRentalPage/>},
    {path: '/rentals',                   element: <UserRentalsPage/>},
    {path: '/rentals/:id',               element: <RentalDetailsPage/>},
    {path: '/profile',                   element: <UserDetailsPage/>},
    {path: '/profile/edit',              element: <UserEditPage/>},
    {path: '/admin/items',               element: <ItemListPage admin/>,     adminOnly: true},
    {path: '/admin/items/new',           element: <ItemEditPage/>,           adminOnly: true},
    {path: '/admin/items/:id',           element: <ItemDetailsPage admin/>,  adminOnly: true},
    {path: '/admin/items/:id/edit',      element: <ItemEditPage/>,           adminOnly: true},
    {path: '/admin/rentals',             element: <RentalListPage/>,         adminOnly: true},
    {path: '/admin/users',               element: <UserListPage/>,           adminOnly: true},
    {path: '/admin/users/:id',           element: <UserDetailsPage admin/>,  adminOnly: true},
    {path: '/admin/users/:id/edit',      element: <UserEditPage admin/>,     adminOnly: true},
    {path: '/admin/users/:id/rentals',   element: <UserRentalsPage admin/>,  adminOnly: true},
    {path: '/admin/statistics',          element: <StatisticsPage/>,         adminOnly: true},
    {path: '*',                          element: <NotFoundPage/>},
];

const AppLayout: React.FC = () => {
    const {isAdmin} = useAuthContext();
    return (
        <Layout className="min-h-screen!">
            <MenuSider/>
            <Layout.Content className="mt-6 mx-auto px-4 w-full max-w-5xl overflow-[initial]">
                <Routes>
                    {routes.map(({path, element, adminOnly}) => (
                        <Route
                            key={path} path={path}
                            element={adminOnly ? <ProtectedRoute condition={isAdmin}>{element}</ProtectedRoute> : element}
                        />
                    ))}
                </Routes>
            </Layout.Content>
        </Layout>
    );
};

const App: React.FC = () => (
    <ConfigProvider theme={{algorithm: theme.darkAlgorithm}}>
        <AntApp>
            <NotificationBridge/>
            <BrowserRouter>
                <AuthProvider>
                    <Routes>
                        <Route path="/login" element={<LoginPage/>}/>
                        <Route path="/register" element={<RegisterPage/>}/>
                        <Route path="/*" element={<AppLayout/>}/>
                    </Routes>
                </AuthProvider>
            </BrowserRouter>
        </AntApp>
    </ConfigProvider>
);

export default App;
