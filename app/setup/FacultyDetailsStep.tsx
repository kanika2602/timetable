
'use client';
import { useState } from 'react';

export default function FacultyDetailsStep({ facultyList, updateFacultyList, nextStep, prevStep }) {
  const [faculty, setFaculty] = useState(facultyList);
  const [errors, setErrors] = useState({});

  const commonSubjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History',
    'Geography', 'Computer Science', 'Economics', 'Political Science',
    'Philosophy', 'Psychology', 'Sociology', 'Statistics', 'Literature'
  ];

  const handleFacultyChange = (index, field, value) => {
    const updatedFaculty = [...faculty];
    updatedFaculty[index] = {
      ...updatedFaculty[index],
      [field]: value
    };
    setFaculty(updatedFaculty);

    if (errors[`${index}_${field}`]) {
      const newErrors = { ...errors };
      delete newErrors[`${index}_${field}`];
      setErrors(newErrors);
    }
  };

  const handleSubjectAdd = (index, subject) => {
    const updatedFaculty = [...faculty];
    if (!updatedFaculty[index].subjects.includes(subject)) {
      updatedFaculty[index].subjects = [...updatedFaculty[index].subjects, subject];
      setFaculty(updatedFaculty);
    }
  };

  const handleSubjectRemove = (index, subject) => {
    const updatedFaculty = [...faculty];
    updatedFaculty[index].subjects = updatedFaculty[index].subjects.filter(s => s !== subject);
    setFaculty(updatedFaculty);
  };

  const handleCustomSubject = (index, customSubject) => {
    if (customSubject.trim()) {
      handleSubjectAdd(index, customSubject.trim());
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    faculty.forEach((f, index) => {
      if (!f.name.trim()) {
        newErrors[`${index}_name`] = 'Faculty name is required';
      }
      if (!f.email.trim()) {
        newErrors[`${index}_email`] = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(f.email)) {
        newErrors[`${index}_email`] = 'Please enter a valid email address';
      }
      if (f.subjects.length === 0) {
        newErrors[`${index}_subjects`] = 'At least one subject is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      updateFacultyList(faculty);
      nextStep();
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Faculty Details</h2>
        <p className="text-gray-600">Add information for each faculty member</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-8">
          {faculty.map((f, index) => (
            <div key={f.id} className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Faculty Member #{index + 1}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={f.name}
                    onChange={(e) => handleFacultyChange(index, 'name', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors[`${index}_name`] ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter faculty name"
                  />
                  {errors[`${index}_name`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`${index}_name`]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={f.email}
                    onChange={(e) => handleFacultyChange(index, 'email', e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      errors[`${index}_email`] ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter email address"
                  />
                  {errors[`${index}_email`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`${index}_email`]}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Hours Per Day
                </label>
                <input
                  type="number"
                  value={f.maxHoursPerDay}
                  onChange={(e) => handleFacultyChange(index, 'maxHoursPerDay', parseInt(e.target.value))}
                  className="w-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="1"
                  max="8"
                />
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subjects Taught *
                </label>
                
                {f.subjects.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {f.subjects.map(subject => (
                      <span
                        key={subject}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center space-x-2"
                      >
                        <span>{subject}</span>
                        <button
                          type="button"
                          onClick={() => handleSubjectRemove(index, subject)}
                          className="w-4 h-4 flex items-center justify-center cursor-pointer"
                        >
                          <i className="ri-close-line text-xs"></i>
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div className="mb-3">
                  <p className="text-sm text-gray-600 mb-2">Common subjects:</p>
                  <div className="flex flex-wrap gap-2">
                    {commonSubjects.map(subject => (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => handleSubjectAdd(index, subject)}
                        disabled={f.subjects.includes(subject)}
                        className={`px-3 py-1 rounded-full text-sm border whitespace-nowrap cursor-pointer ${
                          f.subjects.includes(subject)
                            ? 'bg-gray-100 border-gray-300 text-gray-400'
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Type custom subject and press Enter"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleCustomSubject(index, (e.target as HTMLInputElement).value);
                        (e.target as HTMLInputElement).value = '';
                      }
                    }}
                  />
                </div>

                {errors[`${index}_subjects`] && (
                  <p className="text-red-500 text-sm mt-1">{errors[`${index}_subjects`]}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between pt-8">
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
            Continue to Class Info
          </button>
        </div>
      </form>
    </div>
  );
}
