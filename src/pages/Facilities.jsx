import { useEffect, useState } from 'react';
import { FaWifi, FaHospital, FaUtensils, FaParking, FaVideo, FaShieldAlt, FaWater, FaBolt, FaBed } from 'react-icons/fa';

const facilities = [
  { icon: FaWifi, name: '24/7 Wi-Fi', description: 'High-speed internet connectivity' },
  { icon: FaHospital, name: 'Nearby Hospital', description: 'Within 5 minutes distance' },
  { icon: FaUtensils, name: 'Meal Facilities', description: 'Breakfast, Lunch, and Dinner' },
  { icon: FaParking, name: 'Parking Space', description: 'Secure parking available' },
  { icon: FaVideo, name: 'CCTV Surveillance', description: '24/7 security monitoring' },
  { icon: FaShieldAlt, name: 'Security Services', description: 'Round-the-clock security' },
  { icon: FaWater, name: 'RO & Hot Water', description: 'Pure drinking & warm bath water' },
  { icon: FaBolt, name: '24/7 Electricity', description: 'Uninterrupted power supply' },
  { icon: FaBed, name: '3-Star Rooms', description: 'Comfortable living spaces' },
];

function Facilities() {

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-12">Our Facilities</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {facilities.map((facility, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center"
          >
            <facility.icon className="w-12 h-12 text-emerald-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">{facility.name}</h3>
            <p className="text-gray-600">{facility.description}</p>
          </div>
        ))}
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Location</h2>
        <div className="bg-white p-4 rounded-lg shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3786.105946521564!2d76.55998587588043!3d18.388028673208165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf832808ee7393%3A0xd25f4a3dac24bbde!2sGurukul%20Aawas!5e0!3m2!1sen!2sin!4v1738393206246!5m2!1sen!2sin"
            width="100%"
            height="400"
            className="border-none"
            title="Gurukul Aawas"
            loading="lazy"
          ></iframe>
        </div>
      </div>


      <div className="bg-gray-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-8">Additional Amenities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Study Room</h3>
            <p className="text-gray-600 mb-4">
              Dedicated space for focused studying with proper lighting and furniture
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Common Areas</h3>
            <p className="text-gray-600 mb-4">
              Recreational spaces for relaxation and social interaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Facilities;