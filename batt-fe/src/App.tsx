import MainPage from "./pages/MainPage";
import { Routes, Route, useLocation } from "react-router-dom";
import TransferPerformancePage from "./pages/TransferPerformancePage";
import Header from "./components/Header";
import { CssBaseline } from "@mui/joy";
import LoginPage from "./pages/LoginPage";

function App() {
  const location = useLocation();
  const hideHeaderPaths = ['/login']; // 이 경로에서는 Header를 숨김

  const isHeaderVisible = !hideHeaderPaths.includes(location.pathname);


  return (
    <>
      <CssBaseline />
      {isHeaderVisible && <Header />}
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/transfer" element={<TransferPerformancePage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </>
  );
}

export default App;
