import React from 'react';

const StudentDashboard = () => {
  const courses = {
    purchased: [
      {
        id: 1,
        title: 'Advanced Mathematics',
        progress: 75,
        nextSession: '2024-01-15 10:00 AM',
        hasLiveSession: true
      },
      {
        id: 2,
        title: 'Physics for Beginners',
        progress: 40,
        nextSession: '2024-01-16 02:00 PM',
        hasLiveSession: false
      }
    ],
    available: [
      {
        id: 3,
        title: 'Chemistry Fundamentals',
        price: '$49.99',
        duration: '8 weeks'
      },
      {
        id: 4,
        title: 'Biology Essentials',
        price: '$39.99',
        duration: '6 weeks'
      }
    ]
  };

  const pendingPayments = [
    { id: 1, course: 'Chemistry Fundamentals', amount: '$49.99', dueDate: '2024-01-20' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's your learning overview.</p>
        </div>

        {/* Notifications */}
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Pending actions required
              </h3>
              <div className="mt-1 text-sm text-yellow-700">
                <p>You have {pendingPayments.length} pending payment(s)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Purchased Courses */}
          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Purchased Courses</h2>
            <div className="space-y-4">
              {courses.purchased.map(course => (
                <div key={course.id} className="border border-gray-200 rounded-xl p-4 hover:border-[#2D8CFF] transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900">{course.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Purchased
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-[#2D8CFF] h-2 rounded-full transition-all" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Next: {course.nextSession}</span>
                    <div className="flex space-x-2">
                      {course.hasLiveSession && (
                        <button className="bg-[#2D8CFF] text-white px-3 py-1 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors shadow-sm">
                          Join Zoom
                        </button>
                      )}
                      <button className="border border-[#2D8CFF] text-[#2D8CFF] px-3 py-1 rounded-xl text-sm font-medium hover:bg-blue-50 transition-colors">
                        Recordings
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Available Courses & Pending Payments */}
          <div className="space-y-6">
            {/* Available Courses */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Available Courses</h2>
              <div className="space-y-4">
                {courses.available.map(course => (
                  <div key={course.id} className="border border-gray-200 rounded-xl p-4 hover:border-[#2D8CFF] transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">{course.title}</h3>
                      <span className="text-lg font-bold text-[#2D8CFF]">{course.price}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Duration: {course.duration}</p>
                    <button className="w-full bg-[#2D8CFF] text-white py-2 rounded-xl font-medium hover:bg-blue-600 transition-colors shadow-sm">
                      Purchase Course
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Pending Payments */}
            <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Pending Payments</h2>
              <div className="space-y-3">
                {pendingPayments.map(payment => (
                  <div key={payment.id} className="flex justify-between items-center p-3 bg-red-50 rounded-xl">
                    <div>
                      <p className="font-medium text-gray-900">{payment.course}</p>
                      <p className="text-sm text-gray-600">Due: {payment.dueDate}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">{payment.amount}</p>
                      <button className="text-[#2D8CFF] text-sm font-medium hover:text-blue-600">
                        Pay Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;