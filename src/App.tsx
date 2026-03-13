/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Store from './Store';
import Dashboard from './Dashboard';
import Login from './Login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    setIsAuthenticated(auth === 'true');
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  if (isAuthenticated === null) return null;

  return (
    <Router>
      <Routes>
        {/* Public Store Route */}
        <Route path="/" element={<Store />} />

        {/* Admin Routes */}
        <Route 
          path="/admin" 
          element={
            isAuthenticated ? (
              <Dashboard />
            ) : (
              <Login onLogin={handleLogin} />
            )
          } 
        />

        {/* Catch all - redirect to store */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
