import React, { useState } from 'react';

const CourseDetailPage = () => {
  const [course, setCourse] = useState({
    id: 1,
    title: 'Advanced Mathematics',
    description: 'Comprehensive course covering advanced mathematical concepts including calculus, linear algebra, and differential equations. Perfect for students preparing for university entrance exams.',
    price: '$79.99',
    duration: '12 weeks',
    level: 'Advanced',
    instructor: 'Dr. Sarah Johnson',
    rating: 4.8,
    students: 1247,
    isPurchased: false,
    sessions: [
      { id: 1, title: 'Introduction to Calculus', date: '2024-01-15', time: '10:00 AM', duration: '2 hours' },
      { id: 2, title: 'Limits and Continuity', date: '2024-01-22', time: '10:00 AM', duration: '2 hours' },
      { id: 3, title: 'Derivatives', date: '2024-01-29', time: '10:00 AM', duration: '2 hours' }
    ]
  });

  const [showReceiptUpload, setShowReceiptUpload] = useState(false);

  const handlePurchase = () => {
    setCourse({ ...course, isPurchased: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Course Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  {course.rating} ({course.students} students)
                </span>
                <span>•</span>
                <span>{course.level}</span>
                <span>•</span>
                <span>{course.duration}</span>
              </div>
            </div>
            {course.isPurchased && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                Purchased
              </span>
            )}
          </div>

          <p className="text-gray-700 mb-6 leading-relaxed">{course.description}</p>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-[#2D8CFF]">{course.price}</p>
              <p className="text-sm text-gray-600">One-time payment</p>
            </div>
            <div className="flex space-x-3">
              {!course.isPurchased ? (
                <button
                  onClick={handlePurchase}
                  className="bg-[#2D8CFF] text-white px-6 py-3 rounded-2xl font-medium hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
                >
                  Purchase Course
                </button>
              ) : (
                <button className="bg-green-600 text-white px-6 py-3 rounded-2xl font-medium hover:bg-green-700 transition-colors shadow-md">
                  Join Zoom Session
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Course Sessions */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Course Sessions</h2>
          <div className="space-y-3">
            {course.sessions.map(session => (
              <div key={session.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-xl hover:border-[#2D8CFF] transition-colors">
                <div>
                  <h3 className="font-medium text-gray-900">{session.title}</h3>
                  <p className="text-sm text-gray-600">
                    {session.date} • {session.time} • {session.duration}
                  </p>
                </div>
                {course.isPurchased ? (
                  <button className="bg-[#2D8CFF] text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors">
                    Join Session
                  </button>
                ) : (
                  <span className="text-sm text-gray-500">Purchase to access</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Payment Receipt Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Receipt</h2>
          {!showReceiptUpload ? (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No receipt uploaded</h3>
              <p className="mt-1 text-sm text-gray-500">Upload your payment receipt for verification.</p>
              <div className="mt-6">
                <button
                  onClick={() => setShowReceiptUpload(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-2xl text-white bg-[#2D8CFF] hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2D8CFF]"
                >
                  Upload Receipt
                </button>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6">
              <div className="flex justify-center">
                <div className="space-y-4 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-gray-600">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-[#2D8CFF] hover:text-blue-500 focus-within:outline-none">
                      <span>Upload a file</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, PDF up to 10MB</p>
                </div>
              </div>
              <div className="flex justify-center space-x-3 mt-4">
                <button
                  onClick={() => setShowReceiptUpload(false)}
                  className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-[#2D8CFF] text-white rounded-xl text-sm font-medium hover:bg-blue-600 transition-colors">
                  Submit Receipt
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;