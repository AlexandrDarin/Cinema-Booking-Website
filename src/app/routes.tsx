import { ReactNode } from "react"; // Добавили этот импорт
import { createBrowserRouter, Navigate } from "react-router";
import Root from "./components/Root";
import Home from "./components/Home";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import MovieDetails from "./components/MovieDetails";
import Login from "./components/Login";
import { useAuth } from './context/AuthContext';

// Исправили тип children на ReactNode
const ProtectedRoute = ({ children, role }: { children: ReactNode, role?: string }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { 
        index: true, 
        element: <Home /> 
      },
      { 
        path: "login", 
        element: <Login /> 
      },
      { 
        path: "user-dashboard", 
        element: (
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        ) 
      },
      { 
        path: "admin-dashboard", 
        element: (
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        ) 
      },
      { 
        path: "movie/:id", 
        element: <MovieDetails /> 
      },
    ],
  },
]);