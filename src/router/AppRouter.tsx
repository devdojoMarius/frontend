import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { ReactNode } from 'react';
import { NotFound } from '../page';
import LoginPage from '../page/LoginPage';
import DashboardPage from '../page/DashboardPage';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';
import SettingPage from '../page/SettingPage';
import RoleProtectedRoute from './RoleProtectedRoute';
import { UserRole } from '../types';
import AdminOverview from '../components/Admin/AdminOverview';
import ScoreboardPage from '../page/ScoreboardPage';
import LanguagePage from '../page/admin/LanguagePage';
import CreateTaskPage from '../page/TaskEditorPage';
import TaskManagementPage from '../page/admin/TaskManagementPage';
import AppLayout from '../layout/AppLayout';
import { CompilerDetailPage } from '../page/admin/CompilerDetailPage';
import TaskOverview from '../components/Task/TaskOverview';
import ProfessorOverviewPage from '../page/professor/ProfessorOverviewPage';
import TaskDetailView from '../components/Task/TaskDetailView';
import LanguageEditorPage from '../components/Language/LanguageEditorPage';
import { CompilerOverview } from '../components/Compiler';
import { useUser } from '../context/useUser';
import UserManagementPage from '../page/admin/UserManagementPage';
import UserEditPage from '../page/admin/UserEditPage';

export default function AppRouter(): ReactNode {
  const { hasRole } = useUser();
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Navigate to='/dashboard' replace />} />
        {/* Public Pages */}
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<LoginPage />} />
        </Route>

        {/* Private Pages (mit Toolpad Layout) */}
        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route path='/dashboard' element={<DashboardPage />} />
            <Route path='/settings' element={<SettingPage />} />
            <Route path='/tasks' element={<TaskOverview />} />
            <Route path='/tasks/:taskId' element={<TaskDetailView />} />
            <Route path='/scoreboard' element={<ScoreboardPage />} />
            <Route
              element={
                <RoleProtectedRoute
                  requiredRoles={[UserRole.PROFESSOR, UserRole.ADMIN]}
                />
              }
            >
              {hasRole([UserRole.ADMIN]) && (
                <Route path='/p' element={<AdminOverview />} />
              )}
              {!hasRole([UserRole.ADMIN]) && (
                <Route path='/p' element={<ProfessorOverviewPage />} />
              )}
              <Route path='/p/users' element={<UserManagementPage />} />
              <Route path='/p/users/:id' element={<UserEditPage />} />

              <Route path='/p/tasks' element={<TaskManagementPage />} />
              <Route path='/p/tasks/-' element={<CreateTaskPage />} />
              <Route path='/p/tasks/-/:taskId' element={<CreateTaskPage />} />
              <Route
                element={
                  <RoleProtectedRoute requiredRoles={[UserRole.ADMIN]} />
                }
              >
                <Route path='/p/languages' element={<LanguagePage />} />
                <Route path='/p/languages/-' element={<LanguageEditorPage />} />
                <Route
                  path='/p/languages/-/:languageId'
                  element={<LanguageEditorPage />}
                />
                <Route path='/p/compilers' element={<CompilerOverview />} />
                <Route
                  path='/p/compilers/:compilerId'
                  element={<CompilerDetailPage />}
                />
              </Route>
            </Route>
          </Route>
        </Route>

        {/* 404 */}
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Router>
  );
}
