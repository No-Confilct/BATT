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
import MypageLayout from "./pages/MypageLayout";
import "./app/globals.css";
import SearchResultPage from "./pages/SearchResultPage";

const LayoutWithHeader = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

function App() {
  return (
    <>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/transfer" element={<TransferPerformancePage />} />

        <Route element={<LayoutWithHeader />}>
          <Route path="/" element={<MainPage />} />
          <Route path="/search" element={<SearchResultPage />} />
          <Route path="/transfer" element={<TransferPerformancePage />} />
          <Route path="/transfer-performance" element={<TransferPage />} />
          <Route
            path="/performance/:performanceId"
            element={<PerformanceInfoPage />}
          />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/success" element={<PaymentSuccessPage />} />
          <Route path="/fail" element={<FailPage />} />
        </Route>
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/mypage/*" element={<MypageLayout />} />
      </Routes>
    </>
  );
}

export default App;
