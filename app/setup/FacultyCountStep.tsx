
'use client';
import { useState } from 'react';

export default function FacultyCountStep({ count, updateCount, nextStep, prevStep }) {
  const [facultyCount, setFacultyCount] = useState(count || '');
  const [error, setError] = useState('');

  const handleCountChange = (value) => {
    setFacultyCount(value);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numCount = parseInt(facultyCount);
    
    if (!facultyCount || isNaN(numCount) || numCount < 1) {
      setError('Please enter a valid number of faculty members (minimum 1)');
      return;
    }
    
    if (numCount > 50) {
      setError('Maximum 50 faculty members allowed');
      return;
    }

    updateCount(numCount);
    nextStep();
  };

  const quickSelect = (num) => {
    setFacultyCount(num);
    if (error) setError('');
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Faculty Count</h2>
        <p className="text-gray-600">How many faculty members will be teaching at your college?</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Faculty Members *
          </label>
          <input
            type="number"
            value={facultyCount}
            onChange={(e) => handleCountChange(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg ${
              error ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter number of faculty members"
            min="1"
            max="50"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>

        <div>
          <p className="text-sm text-gray-600 mb-3">Quick select common sizes:</p>
          <div className="flex flex-wrap gap-3">
            {[5, 10, 15, 20, 25, 30].map(num => (
              <button
                key={num}
                type="button"
                onClick={() => quickSelect(num)}
                className={`px-4 py-2 rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  parseInt(facultyCount) === num
                    ? 'bg-blue-100 border-blue-500 text-blue-700'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {num} Faculty
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-information-line text-blue-600"></i>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-1">What's Next?</h4>
              <p className="text-blue-700 text-sm">
                After this step, you'll add details for each faculty member including their name, 
                email address, and the subjects they teach.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={prevStep}
            className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer"
          >
            Previous
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            Continue to Faculty Details
          </button>
        </div>
      </form>
    </div>
  );
}
