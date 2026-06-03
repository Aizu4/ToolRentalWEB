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
import NotFoundPage from './pages/fallback/NotFoundPage.tsx';
import {AuthProvider} from './context/AuthContext.tsx';

const AppLayout: React.FC = () => (
    <Layout className="min-h-screen!">
        <MenuSider/>
        <Layout.Content className="mt-6 mx-auto px-4 w-full max-w-5xl overflow-[initial]">
            <Routes>
                <Route path="/" element={<Navigate to="/items" replace/>}/>
                <Route path="/items" element={<ItemListPage/>}/>
                <Route path="/items/new" element={<ItemEditPage/>}/>
                <Route path="/items/:id" element={<ItemDetailsPage/>}/>
                <Route path="/items/:id/edit" element={<ItemEditPage/>}/>
                <Route path="/items/:id/rent" element={<ItemRentalPage/>}/>
                <Route path="/rentals" element={<RentalListPage/>}/>
                <Route path="/rentals/:id" element={<RentalDetailsPage/>}/>
                <Route path="/profile" element={<UserDetailsPage/>}/>
                <Route path="/profile/edit" element={<UserEditPage/>}/>
                <Route path="/profile/rentals" element={<UserRentalsPage/>}/>
                <Route path="/users" element={<UserListPage/>}/>
                <Route path="/users/:id" element={<UserDetailsPage/>}/>
                <Route path="/users/:id/edit" element={<UserEditPage/>}/>
                <Route path="/users/:id/rentals" element={<UserRentalsPage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Routes>
        </Layout.Content>
    </Layout>
);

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
