import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import JobFeed from './pages/JobFeed';
import JobDetail from './pages/JobDetail';
import ResumeManager from './pages/ResumeManager';
import Messages from './pages/Messages';
import Applications from './pages/Applications';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="jobs" element={<JobFeed />} />
        <Route path="jobs/:id" element={<JobDetail />} />
        <Route path="resumes" element={<ResumeManager />} />
        <Route path="messages" element={<Messages />} />
        <Route path="applications" element={<Applications />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
