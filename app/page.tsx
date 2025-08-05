
'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            College Timetable Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Automatically generate optimized timetables for your college. Simply input basic information, 
            faculty details, and class requirements - our AI will handle the rest with zero conflicts.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-8 text-center">How It Works</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">College Info</h3>
                <p className="text-gray-600">Enter basic college details like name, ID, and general information</p>
              </div>

              <div className="text-center p-6 bg-green-50 rounded-xl">
                <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Faculty Count</h3>
                <p className="text-gray-600">Specify how many faculty members will be teaching</p>
              </div>

              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <div className="w-16 h-16 bg-purple-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Faculty Details</h3>
                <p className="text-gray-600">Add each faculty member's name, email, and courses they teach</p>
              </div>

              <div className="text-center p-6 bg-orange-50 rounded-xl">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Class Info</h3>
                <p className="text-gray-600">Configure sections, class names, and time availability</p>
              </div>

              <div className="text-center p-6 bg-red-50 rounded-xl">
                <div className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  5
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">AI Generation</h3>
                <p className="text-gray-600">AI creates optimized timetable with no conflicts or overloads</p>
              </div>

              <div className="text-center p-6 bg-indigo-50 rounded-xl">
                <div className="w-16 h-16 bg-indigo-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  6
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Auto Email</h3>
                <p className="text-gray-600">Timetables automatically sent to faculty email addresses</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">Key Features</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Complete Subject Coverage</h4>
                  <p className="text-gray-600">Ensures all students get every required subject during the week</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Zero Conflicts</h4>
                  <p className="text-gray-600">Prevents any class scheduling or faculty timing conflicts</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Balanced Distribution</h4>
                  <p className="text-gray-600">Avoids back-to-back classes and balances teacher workloads</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Instant Delivery</h4>
                  <p className="text-gray-600">Automatically emails timetables to all faculty members</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/setup">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-4 rounded-xl text-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg whitespace-nowrap cursor-pointer">
                Start Creating Timetable
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
