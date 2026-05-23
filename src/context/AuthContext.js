import React, { createContext, useState, useEffect } from 'react';

// 1. Create the context
export const AuthContext = createContext();

// 2. Create the provider component
export const AuthProvider = ({ children }) => {
    const [userInfo, setUserInfo] = useState(null);

    // 3. On initial load, check localStorage for existing user info
    useEffect(() => {
        const storedUserInfo = localStorage.getItem('userInfo');
        if (storedUserInfo) {
            setUserInfo(JSON.parse(storedUserInfo));
        }
    }, []);

    // 4. Login function
    const login = (userData) => {
        localStorage.setItem('userInfo', JSON.stringify(userData));
        setUserInfo(userData);
    };

    // 5. Logout function
    const logout = () => {
        localStorage.removeItem('userInfo');
        setUserInfo(null);
    };

    // 6. Provide the state and functions to children
    return (
        <AuthContext.Provider value={{ userInfo, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};