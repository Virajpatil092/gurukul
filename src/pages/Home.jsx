import { Link } from 'react-router-dom';
import { FaBed, FaWifi, FaBook } from 'react-icons/fa';

// Sample images - replace with actual hostel images
const galleryImages = [
  { url: '/dorm.jpeg', alt: 'Dorm' },
  { url: 'hostel.jpeg', alt: 'Hostel' },
  { url: 'hostel2.jpeg', alt: 'Hostel 2' },
  { url: 'rooms.jpeg', alt: 'Rooms' },
  { url: 'rooms2.jpeg', alt: 'Rooms2' },
  { url: 'rooms3.jpeg', alt: 'Rooms3' },
];

function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-emerald-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Welcome to Gurukul Aawas
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Your Home Away From Home - A Perfect Place for Students
            </p>
            <Link
              to="/contact"
              className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition duration-300"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <FaBed className="w-12 h-12 mx-auto text-emerald-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Comfortable Rooms</h3>
              <p className="text-gray-600">
                Well-furnished rooms with modern amenities for a comfortable stay
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <FaWifi className="w-12 h-12 mx-auto text-emerald-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">24/7 Wi-Fi</h3>
              <p className="text-gray-600">
                High-speed internet connectivity for uninterrupted learning
              </p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <FaBook className="w-12 h-12 mx-auto text-emerald-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Study Environment</h3>
              <p className="text-gray-600">
                Dedicated study rooms and peaceful atmosphere
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transform hover:scale-105 transition duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Join Our Community?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Experience the perfect blend of comfort and academic excellence
          </p>
          <div className="space-x-4">
            <Link
              to="/rooms"
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition duration-300"
            >
              View Rooms
            </Link>
            <Link
              to="/contact"
              className="bg-gray-100 text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;