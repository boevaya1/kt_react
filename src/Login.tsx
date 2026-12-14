
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api/axios';
import { useAuthStore } from './store/authStore';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await api.post('/auth/login', {
                email,
                password,
            });

            login(
                response.data.accessToken,
                response.data.refreshToken
            );

            navigate('/');
        } catch {
            setError('Неверный email или пароль');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Вход</h2>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />

            <button type="submit">Войти</button>

            {error && <p>{error}</p>}
        </form>
    );
}

export default Login;
