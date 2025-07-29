import MainPage from "./pages/MainPage";
import { Routes, Route } from 'react-router-dom';
import TransferPerformancePage from "./pages/TransferPerformancePage";
import BookingPage from "./pages/BookingPage";
import { CssBaseline } from "@mui/joy";


function App() {
  return (
    <>
    <CssBaseline />
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/transfer" element={<TransferPerformancePage />} />
      <Route path="/booking" element={<BookingPage />} />
    </Routes>
    </>
  );
}

export default App;
