import React from 'react';
import { FaUser, FaGraduationCap, FaEnvelope, FaIdCard, FaMapMarkerAlt, FaPhone, FaCheckCircle, FaClock, FaCalendar, FaBook } from 'react-icons/fa';
import { RiShieldCheckLine, RiShieldFlashLine } from 'react-icons/ri';

const StudentProfile = ({ studentData = {} }) => {
  const { 
    personal_info = {}, 
    academic_info = { courses: [], joined_at: new Date().toISOString() }, 
    account_info = {} 
  } = studentData;

  const isVerified = Boolean(account_info.verified);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E7F0FF] to-white p-4 md:p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1F44]">
              Student Profile
            </h1>
            <p className="text-[#2D8CFF] mt-2">Welcome to your academic dashboard</p>
          </div>
          <div className="bg-[#2D8CFF] text-white px-4 py-2 rounded-lg shadow-lg">
            <span className="font-semibold">{personal_info.user_code || 'N/A'}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-lg border border-[#E7F0FF] p-6">
            <div className="flex items-center mb-6">
              <div className="bg-[#2D8CFF] p-3 rounded-full mr-4">
                <FaUser className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1F44]">Personal Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoItem 
                icon={<FaUser className="text-[#2D8CFF]" />}
                label="Full Name"
                value={personal_info.full_name || 'N/A'}
              />
              <InfoItem 
                icon={<FaEnvelope className="text-[#2D8CFF]" />}
                label="Email"
                value={personal_info.email || 'N/A'}
              />
              <InfoItem 
                icon={<FaIdCard className="text-[#2D8CFF]" />}
                label="NIC"
                value={personal_info.nic || 'N/A'}
              />
              <InfoItem 
                icon={<FaMapMarkerAlt className="text-[#2D8CFF]" />}
                label="District"
                value={personal_info.district || 'N/A'}
              />
              <InfoItem 
                icon={<FaPhone className="text-[#2D8CFF]" />}
                label="Contact Number"
                value={personal_info.contact_number || 'N/A'}
              />
              <InfoItem 
                icon={isVerified ? <RiShieldCheckLine className="text-[#2D8CFF]" /> : <RiShieldFlashLine className="text-[#2D8CFF]" />}
                label="Account Status"
                value={
                  <span className={`flex items-center ${isVerified ? 'text-green-600' : 'text-orange-600'}`}>
                    {isVerified ? (
                      <>
                        <FaCheckCircle className="mr-1" /> Verified
                      </>
                    ) : (
                      <>
                        <FaClock className="mr-1" /> Pending Verification
                      </>
                    )}
                  </span>
                }
              />
            </div>
          </div>

          {/* Academic Information */}
          <div className="bg-white rounded-xl shadow-lg border border-[#E7F0FF] p-6">
            <div className="flex items-center mb-6">
              <div className="bg-[#2D8CFF] p-3 rounded-full mr-4">
                <FaGraduationCap className="text-white text-xl" />
              </div>
              <h2 className="text-2xl font-bold text-[#0A1F44]">Academic Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <InfoItem 
                  icon={<FaGraduationCap className="text-[#2D8CFF]" />}
                  label="Student Group"
                  value={academic_info.student_group || 'N/A'}
                />
                <InfoItem 
                  icon={<FaCalendar className="text-[#2D8CFF]" />}
                  label="Group Year"
                  value={academic_info.group_year || 'N/A'}
                />
                <InfoItem 
                  icon={<FaCalendar className="text-[#2D8CFF]" />}
                  label="Joined Date"
                  value={academic_info.joined_at ? new Date(academic_info.joined_at).toLocaleDateString() : 'N/A'}
                />
              </div>
              
              <div>
                <h3 className="font-semibold text-[#0A1F44] mb-3 flex items-center">
                  <FaBook className="text-[#2D8CFF] mr-2" />
                  Enrolled Courses
                </h3>
                {academic_info.courses && academic_info.courses.length > 0 ? (
                  <ul className="space-y-2">
                    {academic_info.courses.map((course, index) => (
                      <li key={index} className="flex items-center justify-between p-2 bg-[#E7F0FF] rounded">
                        <span className="font-medium">{course.name}</span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          course.status === 'active' ? 'bg-green-100 text-green-800' :
                          course.status === 'paid' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {course.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center p-4 bg-[#E7F0FF] rounded-lg">
                    <p className="text-[#0A1F44]">No courses enrolled yet</p>
                    <button className="mt-2 bg-[#2D8CFF] text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                      Browse Courses
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Quick Stats & Actions */}
        <div className="space-y-6">
          {/* Profile Summary */}
          <div className="bg-white rounded-xl shadow-lg border border-[#E7F0FF] p-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#2D8CFF] to-[#0A1F44] rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                {(personal_info.first_name?.[0] || 'A')}{(personal_info.last_name?.[0] || 'B')}
              </div>
              <h3 className="text-xl font-bold text-[#0A1F44]">{personal_info.full_name || 'N/A'}</h3>
              <p className="text-[#2D8CFF]">{personal_info.user_code || 'N/A'}</p>
              <div className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                isVerified ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
              }`}>
                {isVerified ? 'Verified' : 'Pending Verification'}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-lg border border-[#E7F0FF] p-6">
            <h3 className="font-bold text-[#0A1F44] mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {!isVerified && (
                <button className="w-full bg-[#2D8CFF] text-white py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center">
                  <FaEnvelope className="mr-2" />
                  Verify Email
                </button>
              )}
              <button className="w-full border border-[#2D8CFF] text-[#2D8CFF] py-2 rounded-lg hover:bg-[#E7F0FF] transition-colors">
                Edit Profile
              </button>
              <button className="w-full border border-[#2D8CFF] text-[#2D8CFF] py-2 rounded-lg hover:bg-[#E7F0FF] transition-colors">
                View Courses
              </button>
              <button className="w-full border border-[#2D8CFF] text-[#2D8CFF] py-2 rounded-lg hover:bg-[#E7F0FF] transition-colors">
                Contact Support
              </button>
            </div>
          </div>

          {/* Stats Card */}
          <div className="bg-gradient-to-br from-[#2D8CFF] to-[#0A1F44] rounded-xl shadow-lg p-6 text-white">
            <h3 className="font-bold mb-4">Academic Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span>Courses Enrolled</span>
                <span className="font-bold text-xl">
                  {academic_info.courses?.length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Active Courses</span>
                <span className="font-bold text-xl">
                  {academic_info.courses?.filter(c => c.status === 'active').length || 0}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Member Since</span>
                <span className="font-bold">
                  {academic_info.joined_at ? new Date(academic_info.joined_at).getFullYear() : 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Info Item Component
const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start space-x-3">
    <div className="mt-1">{icon}</div>
    <div>
      <p className="text-sm text-gray-600 font-medium">{label}</p>
      <p className="text-[#0A1F44] font-semibold">{value}</p>
    </div>
  </div>
);

// Example Usage
export const App = () => {
  const studentData = {
    personal_info: {
      first_name: "Anton",
      last_name: "Abitharshan",
      full_name: "Anton Abitharshan",
      email: "aptharshan@gmail.com",
      nic: "953030123V",
      district: "Mannar",
      contact_number: "0712345678",
      user_code: "AL250001"
    },
    academic_info: {
      student_group: "2025AL",
      group_year: 2025,
      joined_at: "2025-09-24T20:29:05.000Z",
      courses: []
    },
    account_info: {
      verified: 0
    }
  };

  return <StudentProfile studentData={studentData} />;
};

export default StudentProfile;
