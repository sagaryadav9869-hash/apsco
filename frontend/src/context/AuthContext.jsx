// ─────────────────────────────────────────────────────────────────────────────
//  Auth Context — JWT-based authentication with localStorage persistence
// ─────────────────────────────────────────────────────────────────────────────
import { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('apsco_user')) || null; }
        catch { return null; }
    });
    const [token, setToken] = useState(() => localStorage.getItem('apsco_token') || null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token) {
            localStorage.setItem('apsco_token', token);
        } else {
            localStorage.removeItem('apsco_token');
        }
    }, [token]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('apsco_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('apsco_user');
        }
    }, [user]);

    async function login(email, password) {
        setLoading(true);
        try {
            const { data } = await authApi.login({ email, password });
            setToken(data.token);
            setUser(data.user);
            return data.user;
        } finally {
            setLoading(false);
        }
    }

    async function register(payload) {
        setLoading(true);
        try {
            const { data } = await authApi.register(payload);
            setToken(data.token);
            setUser(data.user);
            return data.user;
        } finally {
            setLoading(false);
        }
    }

    function logout() {
        setToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
    return ctx;
}
