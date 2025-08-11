import { Navigate } from "react-router-dom";
import type { JSX } from "react";

interface ReverseProtectRouteProps {
  children: JSX.Element;
  isAuthenticated: boolean;
}

export default function ReverseProtectRoute({ isAuthenticated, children }: ReverseProtectRouteProps) {
  if (isAuthenticated) {
    window.alert("잘못된 접근입니다.")
    return <Navigate to="/" replace />;
  }

  return children;
}
