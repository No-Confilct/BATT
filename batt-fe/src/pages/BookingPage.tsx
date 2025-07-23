import { Box } from '@mui/material';
import Header from '../components/booking/Header.tsx';
import SeatMap from '../components/booking/ChoosingSeats/organism/SeatMap.tsx';
import { useState } from 'react';
export default function BookingPage() {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  return (
    <Box
        sx={{
                position: 'relative',
                boxSizing: 'border-box',
        }}
    >
        <Header />
        <SeatMap selectedSeats={selectedSeats} setSelectedSeats={setSelectedSeats} />
        <p>{selectedSeats.join(', ')}</p>
    </Box>
  );
}