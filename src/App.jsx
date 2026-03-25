import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DrivePage from './pages/Drive';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<DrivePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
