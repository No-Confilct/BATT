import { Routes, Route, Outlet } from "react-router-dom";
import MainPage from "./pages/MainPage";
import TransferPage from "./pages/TransferPage";
import TransferPerformancePage from "./pages/TransferPerformancePage";
import BookingPage from "./pages/BookingPage";
import { CssBaseline } from "@mui/joy";
import PaymentPage from "./pages/PaymentPage";
import { PaymentSuccessPage } from "./pages/PaymentSuccessPage";
import { FailPage } from "./pages/FailPage";
import Header from "./components/Header";
import PerformanceInfoPage from "./pages/PerformanceInfoPage";
import LoginPage from "./pages/LoginPage";
import LogoutPage from "./pages/LogoutPage";
import MypageLayout from "./pages/MypageLayout";
import "./app/globals.css";
import SearchResultPage from "./pages/SearchResultPage";
import LoginRedirectPage from "./pages/LoginRedirectPage";
import ProtectRoute from "./lib/auth/ProtectRoute";
import ReverseProtectRoute from "./lib/auth/ReverseProtectRouter";
import { getAccessToken } from "./lib/api/auth";
import NotFoundPage from "./pages/NotFoundPage";


const LayoutWithHeader = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

function App() {
  const isAuthenticated = getAccessToken();

  return (
    <>
      <CssBaseline />
      <Routes>
        <Route element={<LayoutWithHeader />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/search" element={<SearchResultPage />} />
          <Route path="/transfer" element={<TransferPerformancePage />} />
          <Route
            path="/transfer-performance/:performanceId"
            element={<TransferPage />}
          />
          <Route
            path="/performance/:performanceId"
            element={<PerformanceInfoPage />}
          />
        </Route>
        <Route
          path="/booking"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <BookingPage />
            </ProtectRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <PaymentPage />
            </ProtectRoute>
          }
        />
        <Route
          path="/success"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <PaymentSuccessPage />
            </ProtectRoute>
          }
        />
        <Route
          path="/fail"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <FailPage />
            </ProtectRoute>
          }
        />
        <Route
          path="/mypage/*"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <MypageLayout />
            </ProtectRoute>
          }
        />
        <Route path="/login" element={
          <ReverseProtectRoute isAuthenticated={isAuthenticated}>
            <LoginPage />
          </ReverseProtectRoute>

        } />
        <Route
          path="/logout"
          element={
            <ProtectRoute isAuthenticated={isAuthenticated}>
              <LogoutPage />
            </ProtectRoute>
          }
        />
        <Route path="/login/callback" element={<LoginRedirectPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
