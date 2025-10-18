import { useState } from 'react';

const faqs = [
  {
    question: 'What type of rooms are available?',
    answer: 'We offer double sharing rooms that are fully furnished with modern amenities.',
  },
  {
    question: 'Are meals included in the hostel fee?',
    answer: 'Yes, we provide three meals a day - breakfast, lunch, and dinner. All meals are prepared in our hygienic kitchen.',
  },
  {
    question: 'What is the check-in and check-out time?',
    answer: 'Check-in time is 12:00 PM and check-out time is 11:00 AM. Early check-in or late check-out can be arranged upon request.',
  },
  {
    question: 'Is there a curfew time?',
    answer: 'Yes, for security reasons, we have a curfew time of 10:00 PM. Students should return to the hostel by this time.',
  },
  {
    question: 'What security measures are in place?',
    answer: 'We have 24/7 security guards, CCTV surveillance, and controlled access to the building.',
  },
  {
    question: 'Is Wi-Fi available?',
    answer: 'Yes, we provide high-speed Wi-Fi connectivity 24/7 throughout the hostel premises.',
  },
  {
    question: 'What about laundry services?',
    answer: 'We have a dedicated laundry area with washing machines. Professional laundry service is also available at additional cost.',
  },
  {
    question: 'Are visitors allowed?',
    answer: 'Visitors are allowed in common areas during specified hours but are not permitted in residential areas.',
  },
  {
    question: 'What medical facilities are available nearby?',
    answer: 'There is a hospital within 5 minutes of the hostel, and we maintain first aid facilities on-site.',
  },
  {
    question: 'What is the booking process?',
    answer: 'You can book a room by filling out the contact form or calling us directly. A security deposit is required to confirm the booking.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-center mb-12">
        Frequently Asked Questions
      </h1>

      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 focus:outline-none flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium">{faq.question}</span>
                <span className="ml-6">
                  <svg
                    className={`w-6 h-6 transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Additional Help Section */}
      <div className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
        <p className="text-gray-600 mb-8">
          We're here to help. Contact us for any additional questions.
        </p>
        <a
          href="/contact"
          className="bg-emerald-600 text-white px-8 py-3 rounded-lg inline-block font-semibold hover:bg-emerald-700 transition duration-300"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}

export default FAQ;