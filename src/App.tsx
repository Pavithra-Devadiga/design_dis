import { useState } from 'react';
import LandingAnimation from './components/LandingAnimation';
import RideBooking from './components/RideBooking';

function App() {
  const [showBooking, setShowBooking] = useState(false);

  if (!showBooking) {
    return <LandingAnimation onComplete={() => setShowBooking(true)} />;
  }

  return <RideBooking />;
}

export default App;
