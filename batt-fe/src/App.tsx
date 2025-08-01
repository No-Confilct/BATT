import { Routes, Route } from "react-router-dom";

import MainPage from "./pages/MainPage";
import TransferPage from "./pages/TransferPage";
import TransferPerformancePage from "./pages/TransferPerformancePage";
import PerformanceInfoPage from "./pages/PerformanceInfoPage";
import BookingPage from "./pages/BookingPage";
import MypageLayout from "./pages/MypageLayout";
import "./app/globals.css";
import Header from "./components/Header";
import { CssBaseline } from "@mui/joy";

function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/transfer" element={<TransferPerformancePage />} />
        <Route path="/transfer-performance" element={<TransferPage />} />
        <Route
          path="/performance/:performanceId"
          element={<PerformanceInfoPage />}
        />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/mypage/*" element={<MypageLayout />} />
      </Routes>
    </>
  );
}

export default App;
