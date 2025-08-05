
'use client';
import { useState } from 'react';
import Link from 'next/link';
import CollegeInfoStep from './CollegeInfoStep';
import FacultyCountStep from './FacultyCountStep';
import FacultyDetailsStep from './FacultyDetailsStep';
import ClassInfoStep from './ClassInfoStep';
import GenerationStep from './GenerationStep';
import React from 'react';
 import type { Faculty } from './types';


export default function SetupPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [collegeData, setCollegeData] = useState({
    collegeName: '',
    collegeId: '',
    address: '',
    contactEmail: '',
    academicYear: ''
  });
  const [facultyCount, setFacultyCount] = useState(0);
 
  const [facultyList, setFacultyList] = useState<Faculty[]>([]);
  const [classInfo, setClassInfo] = useState({
    sections: 0,
    subjects: [],
    timeSlots: []
  });

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateCollegeData = (data: typeof collegeData) => {
    setCollegeData(data);
  };

  const updateFacultyCount = (count: number) => {
    setFacultyCount(count);
    const newFacultyList = Array(count).fill({}).map((_, index) => ({
      id: index + 1,
      name: '',
      email: '',
      subjects: [],
      maxHoursPerDay: 6
    }));
    setFacultyList(newFacultyList);
  };
  const updateFacultyList = (faculty: Faculty[]) => {
    setFacultyList(faculty);
  };
  const updateClassInfo = (info: typeof classInfo) => {
    setClassInfo(info);
  };
  const steps = [
    { number: 1, title: 'College Info', completed: currentStep > 1 },
    { number: 2, title: 'Faculty Count', completed: currentStep > 2 },
    { number: 3, title: 'Faculty Details', completed: currentStep > 3 },
    { number: 4, title: 'Class Info', completed: currentStep > 4 },
    { number: 5, title: 'Generate', completed: false }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <i className="ri-arrow-left-line text-gray-600"></i>
                <span className="text-gray-600">Back to Home</span>
              </div>
            </Link>
            <h1 className="text-2xl font-bold text-gray-800">Timetable Setup</h1>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep === step.number 
                      ? 'bg-blue-600 text-white' 
                      : step.completed 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step.completed ? (
                      <i className="ri-check-line"></i>
                    ) : (
                      step.number
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    currentStep === step.number ? 'text-blue-600' : 'text-gray-600'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-4 ${
                      step.completed ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-8">
            {currentStep === 1 && (
              <CollegeInfoStep 
                data={collegeData}
                updateData={updateCollegeData}
                nextStep={nextStep}
              />
            )}
            {currentStep === 2 && (
              <FacultyCountStep 
                count={facultyCount}
                updateCount={updateFacultyCount}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {currentStep === 3 && (
              <FacultyDetailsStep 
                facultyList={facultyList}
                updateFacultyList={updateFacultyList}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {currentStep === 4 && (
              <ClassInfoStep 
                classInfo={classInfo}
                updateClassInfo={updateClassInfo}
                nextStep={nextStep}
                prevStep={prevStep}
              />
            )}
            {currentStep === 5 && (
              <GenerationStep 
                collegeData={collegeData}
                facultyList={facultyList}
                classInfo={classInfo}
                prevStep={prevStep}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
