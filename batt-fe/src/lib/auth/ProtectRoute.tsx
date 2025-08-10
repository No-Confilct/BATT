import { Navigate } from "react-router-dom";
import type { JSX } from "react";

interface ProtectRouteProps {
  children: JSX.Element;
  isAuthenticated: boolean;
}

export default function ProtectRoute({ isAuthenticated, children }: ProtectRouteProps) {

  if (!isAuthenticated) {
    localStorage.setItem("redirectPath", window.location.pathname + window.location.search);
    window.alert("로그인 후 사용할 수 있습니다.")
    return <Navigate to="/login" replace />;
  }

  return children;
}
