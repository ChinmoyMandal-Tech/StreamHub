
import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const API_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000') + '/api';

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    useEffect(() => {
        const loadUser = async () => {
            if (token) {
                try {
                    const response = await fetch(`${API_URL}/user`, {
                        method: 'GET',
                        credentials: "include",
                        headers: { 'x-auth-token': token },
                    });

                    if (response.ok) {
                        const userData = await response.json();
                        setUser(userData.data);
                    } else {
                        logout();
                    }
                } catch (error) {
                    console.error('Failed to load user', error);
                    logout();
                }
            }
            setLoading(false);
        };
        setLoading(true);
        loadUser();
    }, [token, API_URL]);

    const login = async (formData) => {
        setLoading(true)
        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                credentials: "include",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (response.ok) {
                localStorage.setItem('token', data.data.accessToken);
                setToken(data.data.accessToken);
                setUser(data.data.user)
                return { success: true };
                
            }
            return { success: false, error: data.message };
        } catch (error) {
            console.error("Error: ",error)
        } finally {
            setLoading(false)
        }
    };

    
    const register = async (formData) => {
        setLoading(true)
        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            if (!response.ok) {
                return { success: false, error: data.message || "Registration failed" };
            }

            return { success:true, message:data.message};
        } finally {
            setLoading(false);
        }
    };

   

    const value = {
        token,
        user,
        loading,
        login,
        register,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            { children}
        </AuthContext.Provider>
    );
};

