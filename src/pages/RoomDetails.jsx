import { Link } from 'react-router-dom';
import { FaBed, FaWifi, FaChair, FaDesktop } from 'react-icons/fa';

const roomFeatures = [
  { icon: FaBed, name: 'Comfortable Bed' },
  { icon: FaWifi, name: 'Wi-Fi Access' },
  { icon: FaChair, name: 'Study Table & Chair' },
  { icon: FaDesktop, name: 'Computer Table' },
];

function RoomDetails() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-12">Room Details</h1>

      {/* Room Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Room Image */}
        <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
          <img src="/rooms2.jpeg" alt="room image" />
        </div>

        {/* Room Features */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Double Sharing Room</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {roomFeatures.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <feature.icon className="w-5 h-5 text-emerald-600" />
                <span>{feature.name}</span>
              </div>
            ))}
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Room Description</h3>
            <p className="text-gray-600">
              Spacious room designed for two students with individual study areas and storage spaces. Perfect for those who prefer a collaborative living environment.
            </p>
          </div>
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2">Amenities Included</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>Individual wardrobe</li>
              <li>Study table and chair</li>
              <li>High-speed internet connection</li>
              <li>Regular housekeeping</li>
              <li>24/7 electricity with backup</li>
            </ul>
          </div>
          <Link
            to="/contact"
            className="bg-emerald-600 text-white px-8 py-3 rounded-lg inline-block font-semibold hover:bg-emerald-700 transition duration-300"
          >
            Book Now
          </Link>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Additional Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Room Rules</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>No smoking allowed</li>
              <li>Quiet hours from 10 PM to 6 AM</li>
              <li>Guests allowed only in common areas</li>
              <li>Keep room clean and tidy</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Safety Features</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>24/7 security surveillance</li>
              <li>Fire safety equipment</li>
              <li>Emergency contact numbers</li>
              <li>First aid facilities</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetails;