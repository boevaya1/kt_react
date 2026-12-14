
import { Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const isAuth = useAuthStore((state) => state.isAuth);

    return isAuth ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;
