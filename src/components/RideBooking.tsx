import { useState } from 'react';
import { MapPin, Clock, DollarSign, Bike, Car, Users } from 'lucide-react';
import MapComponent from './MapComponent';

const driverMessages = [
  'Driver is 2 minutes away',
  'Driver is 15 minutes away',
  'Driver cancelled',
  'Driver is arriving now',
  'Driver is stuck in traffic',
  'No drivers available',
  'Driver is on vacation',
];

const rideTypes = [
  { id: 1, name: 'Economy', icon: Car, basePrice: 120 },
  { id: 2, name: 'Bike', icon: Bike, basePrice: 180 },
  { id: 3, name: 'Premium', icon: Users, basePrice: 85 },
];

export default function RideBooking() {
  const [destination, setDestination] = useState('');
  const [pickup, setPickup] = useState('');
  const [selectedRide, setSelectedRide] = useState<number | null>(null);
  const [fare, setFare] = useState<number | null>(null);
  const [driverStatus, setDriverStatus] = useState('');

  const calculateFare = () => {
    const randomFare = Math.floor(Math.random() * 300) + 50;
    setFare(randomFare);
    const randomMessage = driverMessages[Math.floor(Math.random() * driverMessages.length)];
    setDriverStatus(randomMessage);
  };

  const handleRideSelect = (rideId: number) => {
    setSelectedRide(rideId);
    calculateFare();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold">QuickRide</h1>
          <div className="flex gap-4">
            <button className="px-4 py-2 text-sm hover:bg-gray-800 rounded">Help</button>
            <button className="px-4 py-2 text-sm hover:bg-gray-800 rounded">Profile</button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MapComponent />
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 h-fit">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Book Your Ride</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-2" />
                Where to?
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="inline w-4 h-4 mr-2" />
                Pickup Location
              </label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="Enter pickup location"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">Choose Ride Type</h3>
            <div className="grid grid-cols-3 gap-4">
              {rideTypes.map((ride) => {
                const Icon = ride.icon;
                const displayPrice = selectedRide === ride.id && fare
                  ? fare
                  : ride.basePrice;

                return (
                  <button
                    key={ride.id}
                    onClick={() => handleRideSelect(ride.id)}
                    className={`p-4 border-2 rounded-xl transition-all ${
                      selectedRide === ride.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-8 h-8 mx-auto mb-2 text-gray-700" />
                    <p className="text-sm font-medium text-gray-800">{ride.name}</p>
                    <p className="text-xs text-gray-600 mt-1">₹{displayPrice}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {driverStatus && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800 font-medium">{driverStatus}</p>
            </div>
          )}

          {fare && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Estimated Fare</span>
                <button
                  onClick={calculateFare}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Recalculate
                </button>
              </div>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                <DollarSign className="inline w-6 h-6" />₹{fare}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                *Price may vary based on traffic conditions
              </p>
            </div>
          )}

            <div className="mt-8 flex gap-4">
              <button className="flex-1 bg-red-500 text-white py-4 rounded-lg font-semibold hover:bg-red-600 transition-colors shadow-lg">
                Cancel Ride
              </button>
              <button className="flex-1 bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
          <p className="text-sm text-yellow-800">
            <span className="font-semibold">Note:</span> Driver ratings and vehicle details will be shown after payment
          </p>
        </div>
      </div>
    </div>
  );
}
