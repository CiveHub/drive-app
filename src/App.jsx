import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { requireAuth } from './auth';
import DrivePage from './pages/Drive';

export default function App() {
  const token = requireAuth();
  if (!token) return null;

  return (
    <Routes>
      <Route path="/" element={<DrivePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
