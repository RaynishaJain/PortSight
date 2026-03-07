import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import PortfolioDashboard from './pages/dashboard/PortfolioDashboard';
import ProjectList from './pages/projects/ProjectList';
import RiskOverview from './pages/dashboard/RiskOverview';
import ProjectRanking from './pages/dashboard/ProjectRanking';
import ProjectDetails from './pages/projects/ProjectDetails';
import DecisionLog from './pages/dashboard/DecisionLog';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PortfolioDashboard />} />
            <Route path="projects" element={<ProjectList />} />
            <Route path="risks" element={<RiskOverview />} />
            <Route path="projects/:id" element={<ProjectDetails />} />
            <Route path="decisions" element={<DecisionLog />} />
            <Route path="ranking" element={<ProjectRanking />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;