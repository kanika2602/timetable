
'use client';
import { useState } from 'react';

interface CollegeInfoFormData {
  collegeName: string;
  collegeId: string;
  address: string;
  contactEmail: string;
  academicYear: string;
}

interface CollegeInfoFormErrors {
  collegeName?: string;
  collegeId?: string;
  address?: string;
  contactEmail?: string;
  academicYear?: string;
}

type CollegeInfoStepProps = {
  data: CollegeInfoFormData;
  updateData: (data: CollegeInfoFormData) => void;
  nextStep: () => void;
};

export default function CollegeInfoStep({ data, updateData, nextStep }: CollegeInfoStepProps) {
  const [formData, setFormData] = useState<CollegeInfoFormData>(data);
  const [errors, setErrors] = useState<CollegeInfoFormErrors>({});

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: CollegeInfoFormErrors = {};
    if (!formData.collegeName.trim()) newErrors.collegeName = 'College name is required';
    if (!formData.collegeId.trim()) newErrors.collegeId = 'College ID is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.contactEmail.trim()) newErrors.contactEmail = 'Contact email is required';
    if (!formData.academicYear.trim()) newErrors.academicYear = 'Academic year is required';
    
    if (formData.contactEmail && !/\S+@\S+\.\S+/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      updateData(formData);
      nextStep();
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">College Information</h2>
        <p className="text-gray-600">Enter your college's basic information to get started</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            College Name *
          </label>
          <input
            type="text"
            value={formData.collegeName}
            onChange={(e) => handleChange('collegeName', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.collegeName ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter college name"
          />
          {errors.collegeName && <p className="text-red-500 text-sm mt-1">{errors.collegeName}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            College ID *
          </label>
          <input
            type="text"
            value={formData.collegeId}
            onChange={(e) => handleChange('collegeId', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.collegeId ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter college ID"
          />
          {errors.collegeId && <p className="text-red-500 text-sm mt-1">{errors.collegeId}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address *
          </label>
          <textarea
            value={formData.address}
            onChange={(e) => handleChange('address', e.target.value)}
            rows={3}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.address ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter college address"
            maxLength={500}
          />
          {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Email *
          </label>
          <input
            type="email"
            value={formData.contactEmail}
            onChange={(e) => handleChange('contactEmail', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.contactEmail ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter contact email"
          />
          {errors.contactEmail && <p className="text-red-500 text-sm mt-1">{errors.contactEmail}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Academic Year *
          </label>
          <input
            type="text"
            value={formData.academicYear}
            onChange={(e) => handleChange('academicYear', e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.academicYear ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g., 2024-25"
          />
          {errors.academicYear && <p className="text-red-500 text-sm mt-1">{errors.academicYear}</p>}
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            Continue to Faculty Count
          </button>
        </div>
      </form>
    </div>
  );
}
