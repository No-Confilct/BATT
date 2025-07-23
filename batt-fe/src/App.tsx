import { CssBaseline, GlobalStyles } from '@mui/material';
import BookingPage from './pages/BookingPage.tsx';

function App() {
  return (
    <>
    <CssBaseline />
    {/* <GlobalStyles
    styles={{
      '*': {
        boxSizing: 'border-box',
        html: { margin: 0, padding: 0 },
        body: { margin: 0, padding: 0 },
      },
    }}
    /> */}
    <div>
      <BookingPage />
    </div>
    </>
  );
}

export default App;
