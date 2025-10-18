function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Mission Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Gurukul Aawas</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Established with a vision to provide students with a conducive environment
          for academic excellence and personal growth.
        </p>
      </div>

      {/* Vision and Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-emerald-600 mb-4">Our Vision</h2>
          <p className="text-gray-700">
            To be the leading student accommodation facility that nurtures academic
            excellence while providing a comfortable and secure living environment
            that feels like home.
          </p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-emerald-600 mb-4">Our Mission</h2>
          <p className="text-gray-700">
            To create a supportive and inclusive community that promotes academic
            success, personal development, and lifelong friendships among students
            from diverse backgrounds.
          </p>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <h3 className="text-xl font-semibold mb-3">Excellence</h3>
            <p className="text-gray-600">
              Striving for the highest standards in all aspects of our service
            </p>
          </div>
          <div className="text-center p-6">
            <h3 className="text-xl font-semibold mb-3">Community</h3>
            <p className="text-gray-600">
              Fostering a sense of belonging and mutual support
            </p>
          </div>
          <div className="text-center p-6">
            <h3 className="text-xl font-semibold mb-3">Safety</h3>
            <p className="text-gray-600">
              Ensuring the security and well-being of all residents
            </p>
          </div>
        </div>
      </div>

      {/* Environment Section */}
      <div className="bg-gray-50 p-8 rounded-lg">
        <h2 className="text-3xl font-bold text-center mb-8">Study Environment</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Quiet Hours</h3>
            <p className="text-gray-600 mb-4">
              We maintain strict quiet hours from 10 PM to 6 AM to ensure
              undisturbed study and rest time for all residents.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-3">Study Facilities</h3>
            <p className="text-gray-600 mb-4">
              Our hostel features dedicated study rooms, a library, and
              high-speed internet connectivity to support your academic needs.
            </p>
          </div>
        </div>
      </div>

      {/* Video Testimonials Section */}
      <div className="py-20 bg-gradient-to-b from-white to-emerald-50">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Voices of Our Students
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear directly from our residents about their experiences living at Gurukul Hostel
            and how it has positively impacted their academic journey.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div className="relative">
              <video
                className="w-full h-64 object-cover"
                src="/video.mp4"
                title="Student Testimonial 1"
                controls
                preload="metadata"
              ></video>
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Rahul Kumar</h3>
                  <p className="text-emerald-600 font-semibold">Engineering Student</p>
                </div>
              </div>
              <blockquote className="text-gray-600 italic relative px-8">
                <span className="text-5xl text-emerald-200 absolute top-0 left-0">"</span>
                The study environment here is exceptional. The quiet hours and dedicated
                study rooms have helped me maintain my academic performance. The staff
                is very supportive and the facilities are top-notch.
                <span className="text-5xl text-emerald-200 absolute bottom-0 right-0">"</span>
              </blockquote>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div className="relative">
              <video
                className="w-full h-64 object-cover"
                src="/video.mp4"
                title="Student Testimonial 2"
                controls
                preload="metadata"
              ></video>
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Amit Singh</h3>
                  <p className="text-emerald-600 font-semibold">Medical Student</p>
                </div>
              </div>
              <blockquote className="text-gray-600 italic relative px-8">
                <span className="text-5xl text-emerald-200 absolute top-0 left-0">"</span>
                Living at Gurukul Hostel has been a great experience. The 24/7
                security and healthy meals give my parents peace of mind. The Wi-Fi
                is reliable, which is crucial for my online research.
                <span className="text-5xl text-emerald-200 absolute bottom-0 right-0">"</span>
              </blockquote>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
            <div className="relative">
              <video
                className="w-full h-64 object-cover"
                src="/video.mp4"
                title="Student Testimonial 3"
                controls
                preload="metadata"
              ></video>
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="p-8">
              <div className="flex items-center justify-center mb-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Priya Sharma</h3>
                  <p className="text-emerald-600 font-semibold">Law Student</p>
                </div>
              </div>
              <blockquote className="text-gray-600 italic relative px-8">
                <span className="text-5xl text-emerald-200 absolute top-0 left-0">"</span>
                The community here is amazing. I've made great friends and the
                environment is perfect for both studying and relaxation. The location
                is convenient and the rooms are always well-maintained.
                <span className="text-5xl text-emerald-200 absolute bottom-0 right-0">"</span>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;