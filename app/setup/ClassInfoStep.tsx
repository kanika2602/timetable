'use client';
import { useState } from 'react';

// You need to include Remixicon CSS in your project for the icons to work.
// For example, you can add this line to your globals.css file:
// @import url('https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css');

export default function ClassInfoStep({ classInfo, updateClassInfo, nextStep, prevStep }) {
  const [formData, setFormData] = useState({
    sections: classInfo.sections || 1,
    subjects: classInfo.subjects || [],
    timeSlots: classInfo.timeSlots || [
      { day: 'Monday', startTime: '09:00', endTime: '17:00', periodsPerDay: 8 },
      { day: 'Tuesday', startTime: '09:00', endTime: '17:00', periodsPerDay: 8 },
      { day: 'Wednesday', startTime: '09:00', endTime: '17:00', periodsPerDay: 8 },
      { day: 'Thursday', startTime: '09:00', endTime: '17:00', periodsPerDay: 8 },
      { day: 'Friday', startTime: '09:00', endTime: '17:00', periodsPerDay: 8 }
    ],
    lunchBreak: { start: '12:00', duration: 60 }
  });
  type Errors = {
    sections?: string;
    subjects?: string;
  };
  const [errors, setErrors] = useState<Errors>({});
  const [customSubject, setCustomSubject] = useState('');

  const commonSubjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History',
    'Geography', 'Computer Science', 'Economics', 'Political Science',
    'Philosophy', 'Psychology', 'Sociology', 'Statistics', 'Literature',
    'Art', 'Music', 'Physical Education', 'Business Studies', 'Accounting'
  ];

  const handleSectionChange = (value) => {
    setFormData(prev => ({
      ...prev,
      sections: parseInt(value, 10)
    }));
  };

  const handleSubjectAdd = (subject) => {
    if (!formData.subjects.includes(subject)) {
      setFormData(prev => ({
        ...prev,
        subjects: [...prev.subjects, subject]
      }));
    }
  };

  const handleSubjectRemove = (subject) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s !== subject)
    }));
  };

  const handleCustomSubjectAdd = () => {
    if (customSubject.trim() && !formData.subjects.includes(customSubject.trim())) {
      handleSubjectAdd(customSubject.trim());
      setCustomSubject('');
    }
  };

  const handleTimeSlotChange = (index, field, value) => {
    const updatedTimeSlots = [...formData.timeSlots];
    updatedTimeSlots[index] = {
      ...updatedTimeSlots[index],
      [field]: field === 'periodsPerDay' ? parseInt(value, 10) : value
    };
    setFormData(prev => ({
      ...prev,
      timeSlots: updatedTimeSlots
    }));
  };

  const handleLunchBreakChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      lunchBreak: {
        ...prev.lunchBreak,
        [field]: field === 'duration' ? parseInt(value, 10) : value
      }
    }));
  };

  const validateForm = () => {
    const newErrors: Errors = {};

    if (formData.sections < 1 || isNaN(formData.sections)) {
      newErrors.sections = 'At least 1 section is required';
    }

    if (formData.subjects.length < 3) {
      newErrors.subjects = 'At least 3 subjects are required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      updateClassInfo(formData);
      nextStep();
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Class Information</h2>
        <p className="text-gray-600">Configure your class sections, subjects, and time availability</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Sections *
          </label>
          <input
            type="number"
            value={formData.sections}
            onChange={(e) => handleSectionChange(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.sections ? 'border-red-500' : 'border-gray-300'
            }`}
            min="1"
            max="20"
          />
          {errors.sections && <p className="text-red-500 text-sm mt-1">{errors.sections}</p>}
          <p className="text-gray-500 text-sm mt-1">Each section will have separate timetables</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subjects to be Taught *
          </label>

          {formData.subjects.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {formData.subjects.map(subject => (
                <span
                  key={subject}
                  className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center space-x-2"
                >
                  <span>{subject}</span>
                  <button
                    type="button"
                    onClick={() => handleSubjectRemove(subject)}
                    className="w-4 h-4 flex items-center justify-center cursor-pointer"
                  >
                    <i className="ri-close-line text-xs"></i>
                  </button>
                </span>
              ))}
            </div>
          )}

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Common subjects:</p>
            <div className="flex flex-wrap gap-2">
              {commonSubjects.map(subject => (
                <button
                  key={subject}
                  type="button"
                  onClick={() => handleSubjectAdd(subject)}
                  disabled={formData.subjects.includes(subject)}
                  className={`px-3 py-1 rounded-full text-sm border whitespace-nowrap cursor-pointer ${
                    formData.subjects.includes(subject)
                      ? 'bg-gray-100 border-gray-300 text-gray-400'
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>

          <div className="flex space-x-2">
            <input
              type="text"
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              placeholder="Add custom subject"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCustomSubjectAdd();
                }
              }}
            />
            <button
              type="button"
              onClick={handleCustomSubjectAdd}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm whitespace-nowrap cursor-pointer"
            >
              Add
            </button>
          </div>

          {errors.subjects && <p className="text-red-500 text-sm mt-1">{errors.subjects}</p>}
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Schedule</h3>
          <div className="space-y-4">
            {formData.timeSlots.map((slot, index) => (
              <div key={slot.day} className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Day
                    </label>
                    <input
                      type="text"
                      value={slot.day}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={slot.startTime}
                      onChange={(e) => handleTimeSlotChange(index, 'startTime', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      End Time
                    </label>
                    <input
                      type="time"
                      value={slot.endTime}
                      onChange={(e) => handleTimeSlotChange(index, 'endTime', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Periods/Day
                    </label>
                    <input
                      type="number"
                      value={slot.periodsPerDay}
                      onChange={(e) => handleTimeSlotChange(index, 'periodsPerDay', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      min="4"
                      max="10"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Lunch Break</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lunch Start Time
                </label>
                <input
                  type="time"
                  value={formData.lunchBreak.start}
                  onChange={(e) => handleLunchBreakChange('start', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={formData.lunchBreak.duration}
                  onChange={(e) => handleLunchBreakChange('duration', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  min="30"
                  max="90"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-information-line text-blue-600"></i>
            </div>
            <div>
              <h4 className="font-medium text-blue-800 mb-1">Ready for Generation</h4>
              <p className="text-blue-700 text-sm">
                Once you proceed, our AI will generate an optimized timetable ensuring all subjects
                are covered with no conflicts, balanced workload, and automatic email delivery to faculty.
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
            Generate Timetable
          </button>
        </div>
      </form>
    </div>
  );
}