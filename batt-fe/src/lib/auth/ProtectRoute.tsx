import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";
import type { JSX } from "react";

interface ProtectRouteProps {
  children: JSX.Element;
}

export default function ProtectRoute({ children }: ProtectRouteProps) {
  const accessToken = useAuthStore((state) => state.accessToken);

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
