import MainPage from "./pages/MainPage";
import { Routes, Route } from "react-router-dom";
import TransferPerformancePage from "./pages/TransferPerformancePage";
import BookingPage from "./pages/BookingPage";
import { CssBaseline } from "@mui/joy";
import PaymentPage from "./pages/PaymentPage";
import { PaymentSuccessPage } from "./pages/PaymentSuccessPage";
import { FailPage } from "./pages/FailPage";

import Header from "./components/Header";

function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/transfer" element={<TransferPerformancePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/success" element={<PaymentSuccessPage />} />
        <Route path="/fail" element={<FailPage />} />
      </Routes>

    </>
  );
}

export default App;
