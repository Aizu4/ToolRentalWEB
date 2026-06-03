import type {ReactNode} from 'react';
import NotFoundPage from '../pages/fallback/NotFoundPage.tsx';

interface Props {
    condition: boolean;
    children: ReactNode;
}

export default function ProtectedRoute({condition, children}: Props) {
    return condition ? <>{children}</> : <NotFoundPage/>;
}
