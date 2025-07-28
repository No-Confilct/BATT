import MainPage from "./pages/MainPage";
import { Routes, Route } from 'react-router-dom';
import TransferPerformancePage from "./pages/TransferPerformancePage";


function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/transfer" element={<TransferPerformancePage />} />
    </Routes>
  );
}

export default App;
