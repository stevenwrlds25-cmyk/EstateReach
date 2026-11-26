
import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // Get registered users from Local Storage
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem('users')) || [];
  });

  // Get currently logged-in user
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem('loggedInUser')) || null;
  });

  // REGISTER USER
  const register = (name, email, password) => {

    const existingUser = users.find(
      (u) => u.email === email.toLowerCase().trim()
    );

    if (existingUser) {
      return {
        success: false,
        message: 'Email already registered!'
      };
    }

    const newUser = {
      id: Date.now(),
      name,
      email: email.toLowerCase().trim(),
      password
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);

    localStorage.setItem(
      'users',
      JSON.stringify(updatedUsers)
    );

    return {
      success: true,
      message: 'Registration successful!'
    };
  };

  // LOGIN USER
  const login = (email, password) => {

    const foundUser = users.find(
      (u) =>
        u.email === email.toLowerCase().trim() &&
        u.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: 'Invalid email or password!'
      };
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email
    };

    setUser(loggedInUser);

    localStorage.setItem(
      'loggedInUser',
      JSON.stringify(loggedInUser)
    );

    return {
      success: true,
      message: 'Login successful!'
    };
  };

  // LOGOUT USER
  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        register,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// CUSTOM AUTH HOOK
export const useAuth = () => {
  return useContext(AuthContext);
};
