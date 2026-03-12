import { useEffect, useState } from 'react';
import { Bike } from 'lucide-react';

interface LandingAnimationProps {
  onComplete: () => void;
}

export default function LandingAnimation({ onComplete }: LandingAnimationProps) {
  const [message, setMessage] = useState('Searching for driver...');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setMessage('Driver coming from another city...');
    }, 1500);

    const timer2 = setTimeout(() => {
      setMessage('Recalculating route...');
    }, 2800);

    const redirectTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(redirectTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center overflow-hidden">
      <div className="relative w-full h-64 mb-8">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-1 bg-gray-700 relative overflow-hidden">
            <div className="absolute inset-0 flex gap-8 animate-road">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-1 bg-yellow-400"
                  style={{ minWidth: '48px' }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center">
          <div className="animate-bike-ride">
            <Bike className="w-16 h-16 text-green-500" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">QuickRide</h1>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <p className="text-lg text-gray-300 animate-pulse">{message}</p>
        </div>
      </div>

      <style>{`
        @keyframes bike-ride {
          0% {
            transform: translateX(-100px);
          }
          100% {
            transform: translateX(calc(100vw + 100px));
          }
        }

        @keyframes road {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-96px);
          }
        }

        .animate-bike-ride {
          animation: bike-ride 4s linear infinite;
        }

        .animate-road {
          animation: road 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
