import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import TlLayout from './layouts/TlLayout';
import DevLayout from './layouts/DevLayout';

import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import AdminSigninPage from './pages/AdminSigninPage';
import DevSigninPage from './pages/DevSigninPage';
import TlSigninPage from './pages/TlSigninPage';

import AdminHomePage from './pages/admin/AdminHomePage';
import ApprovalPage from './pages/admin/ApprovalPage';
import ViewEmployeesPage from './pages/admin/ViewEmployeesPage';
import UserEditPage from './pages/admin/UserEditPage';
import AdminUserAddPage from './pages/admin/AdminUserAddPage';
import AdminProjectPage from './pages/admin/AdminProjectPage';
import ViewProjectsPage from './pages/admin/ViewProjectsPage';
import EditProjectPage from './pages/admin/EditProjectPage';
import AssignProjectToTlPage from './pages/admin/AssignProjectToTlPage';
import ChangeProjectStatusPage from './pages/admin/ChangeProjectStatusPage';
import DevAssignPage from './pages/admin/DevAssignPage';
import ViewDevAssignmentsPage from './pages/admin/ViewDevAssignmentsPage';
import AdminTlProgressesPage from './pages/admin/AdminTlProgressesPage';
import AdminDevProgressesPage from './pages/admin/AdminDevProgressesPage';
import AdminDevViewProgressPage from './pages/admin/AdminDevViewProgressPage';
import AdminNotificationPage from './pages/admin/AdminNotificationPage';
import AdminResetPasswordPage from './pages/admin/AdminResetPasswordPage';

import TlHomePage from './pages/tl/TlHomePage';
import TlProjectsPage from './pages/tl/TlProjectsPage';
import TlProjectUpdatePage from './pages/tl/TlProjectUpdatePage';
import TlProgressPage from './pages/tl/TlProgressPage';
import ModuleAssignPage from './pages/tl/ModuleAssignPage';
import TlDevPage from './pages/tl/TlDevPage';
import EditModulePage from './pages/tl/EditModulePage';
import AssignModuleToDevPage from './pages/tl/AssignModuleToDevPage';
import ChangeModuleStatusPage from './pages/tl/ChangeModuleStatusPage';
import TlDevProgressesPage from './pages/tl/TlDevProgressesPage';
import TlNotificationPage from './pages/tl/TlNotificationPage';
import TlProfilePage from './pages/tl/TlProfilePage';
import TlResetPasswordPage from './pages/tl/TlResetPasswordPage';

import DevHomePage from './pages/dev/DevHomePage';
import DevModulePage from './pages/dev/DevModulePage';
import DevProgressPage from './pages/dev/DevProgressPage';
import DevEditProgressPage from './pages/dev/DevEditProgressPage';
import ViewDevProgressPage from './pages/dev/ViewDevProgressPage';
import DevNotificationPage from './pages/dev/DevNotificationPage';
import DevProfilePage from './pages/dev/DevProfilePage';
import DevResetPasswordPage from './pages/dev/DevResetPasswordPage';

function ProtectedRoute({ children, allowedTypes }) {
  const { auth } = useAuth();
  if (!auth) return <Navigate to="/login" replace />;
  if (allowedTypes && !allowedTypes.includes(auth.user_type)) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/admin-signin" element={<AdminSigninPage />} />
            <Route path="/dev-signin" element={<DevSigninPage />} />
            <Route path="/tl-signin" element={<TlSigninPage />} />
          </Route>

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedTypes={[1]}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path="home" element={<AdminHomePage />} />
            <Route path="approvals" element={<ApprovalPage />} />
            <Route path="employees" element={<ViewEmployeesPage />} />
            <Route path="user-edit/:id" element={<UserEditPage />} />
            <Route path="user-add" element={<AdminUserAddPage />} />
            <Route path="create-project" element={<AdminProjectPage />} />
            <Route path="projects" element={<ViewProjectsPage />} />
            <Route path="edit-project/:id" element={<EditProjectPage />} />
            <Route path="assign-project-tl" element={<AssignProjectToTlPage />} />
            <Route path="change-project-status" element={<ChangeProjectStatusPage />} />
            <Route path="assign-dev" element={<DevAssignPage />} />
            <Route path="dev-assignments" element={<ViewDevAssignmentsPage />} />
            <Route path="tl-progresses" element={<AdminTlProgressesPage />} />
            <Route path="dev-progresses" element={<AdminDevProgressesPage />} />
            <Route path="dev-view-progress/:id" element={<AdminDevViewProgressPage />} />
            <Route path="notifications" element={<AdminNotificationPage />} />
            <Route path="reset-password" element={<AdminResetPasswordPage />} />
          </Route>

          <Route
            path="/tl"
            element={
              <ProtectedRoute allowedTypes={[2]}>
                <TlLayout />
              </ProtectedRoute>
            }
          >
            <Route path="home" element={<TlHomePage />} />
            <Route path="projects" element={<TlProjectsPage />} />
            <Route path="project-update" element={<TlProjectUpdatePage />} />
            <Route path="progress" element={<TlProgressPage />} />
            <Route path="module-assign" element={<ModuleAssignPage />} />
            <Route path="modules" element={<TlDevPage />} />
            <Route path="edit-module/:id" element={<EditModulePage />} />
            <Route path="assign-module-todev" element={<AssignModuleToDevPage />} />
            <Route path="change-module-status" element={<ChangeModuleStatusPage />} />
            <Route path="dev-progresses" element={<TlDevProgressesPage />} />
            <Route path="notifications" element={<TlNotificationPage />} />
            <Route path="profile" element={<TlProfilePage />} />
            <Route path="reset-password" element={<TlResetPasswordPage />} />
          </Route>

          <Route
            path="/dev"
            element={
              <ProtectedRoute allowedTypes={[3]}>
                <DevLayout />
              </ProtectedRoute>
            }
          >
            <Route path="home" element={<DevHomePage />} />
            <Route path="modules" element={<DevModulePage />} />
            <Route path="progress" element={<DevProgressPage />} />
            <Route path="edit-progress/:id" element={<DevEditProgressPage />} />
            <Route path="view-progress" element={<ViewDevProgressPage />} />
            <Route path="notifications" element={<DevNotificationPage />} />
            <Route path="profile" element={<DevProfilePage />} />
            <Route path="reset-password" element={<DevResetPasswordPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}