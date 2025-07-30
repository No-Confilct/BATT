import MainPage from "./pages/MainPage";
import { Routes, Route } from "react-router-dom";
import TransferPerformancePage from "./pages/TransferPerformancePage";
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
      </Routes>
    </>
  );
}

export default App;
