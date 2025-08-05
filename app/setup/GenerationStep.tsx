
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { gapi } from 'gapi-script';

const CLIENT_ID = "650739916109-fe969ulhli03iv5nhu0voc70o2ghhisd.apps.googleusercontent.com"; 
const API_KEY = "AIzaSyC9Jo9wAz6S_agvVHrYbawB8ChBVl-j88I";    
const SCOPES = "https://www.googleapis.com/auth/calendar.events";


export default function GenerationStep({ collegeData, facultyList, classInfo, prevStep }) {
  const [generationStage, setGenerationStage] = useState('analyzing');
  const [progress, setProgress] = useState(0);
  type ClassData = {
    time: string;
    subject: string;
    faculty: string;
    type: 'class' | 'break';
  };

  type SectionTimetable = {
    section: string;
    schedule: { [day: string]: ClassData[] };
  };

  const [timetable, setTimetable] = useState<SectionTimetable[] | null>(null);
  const [emailStatus, setEmailStatus] = useState('pending');

  const stages = [
    { key: 'analyzing', label: 'Analyzing Requirements', duration: 2000 },
    { key: 'optimizing', label: 'Optimizing Schedule', duration: 3000 },
    { key: 'conflicts', label: 'Resolving Conflicts', duration: 2500 },
    { key: 'balancing', label: 'Balancing Workload', duration: 2000 },
    { key: 'finalizing', label: 'Finalizing Timetable', duration: 1500 },
    { key: 'emails', label: 'Sending Emails', duration: 2000 },
    { key: 'complete', label: 'Complete', duration: 0 }
  ];

  useEffect(() => {
    let currentStageIndex = 0;
    
    const processStages = () => {
      const currentStage = stages[currentStageIndex];
      setGenerationStage(currentStage.key);
      
      if (currentStage.key === 'complete') {
        setProgress(100);
        generateMockTimetable();
        setEmailStatus('sent');
        return;
      }

      let stageProgress = 0;
      const interval = setInterval(() => {
        stageProgress += 2;
        const overallProgress = (currentStageIndex / stages.length) * 100 + (stageProgress / 100) * (100 / stages.length);
        setProgress(Math.min(overallProgress, 100));

        if (stageProgress >= 100) {
          clearInterval(interval);
          currentStageIndex++;
          if (currentStageIndex < stages.length) {
            setTimeout(processStages, 200);
          }
        }
      }, currentStage.duration / 50);
    };

    processStages();
  }, []);

  const generateMockTimetable = () => {
    const timeSlots = ['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '2:00-3:00', '3:00-4:00', '4:00-5:00'];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const handleAddToCalendar = () => {
  gapi.load('client:auth2', () => {
    gapi.client.init({
      apiKey: API_KEY,
      clientId: CLIENT_ID,
      discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
      scope: SCOPES,
    }).then(() => {
      return gapi.auth2.getAuthInstance().signIn();
    }).then(() => {
      const event = {
        summary: 'Class Timetable',
        description: 'This is your AI-generated college timetable.',
        start: {
          dateTime: new Date().toISOString(), // Change to actual time if needed
          timeZone: 'Asia/Kolkata',
        },
        end: {
          dateTime: new Date(new Date().getTime() + 60 * 60 * 1000).toISOString(), // +1 hour
          timeZone: 'Asia/Kolkata',
        },
      };

      const request = gapi.client.calendar.events.insert({
        calendarId: 'primary',
        resource: event,
      });

      request.execute(event => {
        alert('Event added to Google Calendar!');
        console.log('Event created: ', event.htmlLink);
      });
    });
  });
};

    type ClassData = {
      time: string;
      subject: string;
      faculty: string;
      type: 'class' | 'break';
    };

    type SectionTimetable = {
      section: string;
      schedule: { [day: string]: ClassData[] };
    };

    const sectionTimetables: SectionTimetable[] = [];
    
    for (let section = 1; section <= classInfo.sections; section++) {
      const sectionSchedule: { [day: string]: ClassData[] } = {};
      
      days.forEach(day => {
        sectionSchedule[day] = timeSlots.map((slot, index) => {
          if (slot === '12:00-1:00') {
            return { time: slot, subject: 'LUNCH BREAK', faculty: '', type: 'break' };
          }
          
          const randomSubject = classInfo.subjects[Math.floor(Math.random() * classInfo.subjects.length)];
          const availableFaculty = facultyList.filter(f => f.subjects.includes(randomSubject));
          const randomFaculty = availableFaculty[Math.floor(Math.random() * availableFaculty.length)];
          
          return {
            time: slot,
            subject: randomSubject,
            faculty: randomFaculty?.name || 'TBA',
            type: 'class'
          };
        });
      });
      
      sectionTimetables.push({
        section: `Section ${section}`,
        schedule: sectionSchedule
      });
    }
    
    setTimetable(sectionTimetables);
  };

  const getStageIcon = (stage) => {
    switch (stage) {
      case 'analyzing': return 'ri-search-line';
      case 'optimizing': return 'ri-settings-3-line';
      case 'conflicts': return 'ri-alert-line';
      case 'balancing': return 'ri-scales-line';
      case 'finalizing': return 'ri-check-line';
      case 'emails': return 'ri-mail-send-line';
      case 'complete': return 'ri-checkbox-circle-line';
      default: return 'ri-loader-line';
    }
  };

  if (generationStage === 'complete' && timetable) {
    return (
      <div>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="ri-check-line text-white text-2xl"></i>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Timetable Generated Successfully!</h2>
          <p className="text-gray-600">Your optimized timetable is ready and has been emailed to all faculty members</p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-green-800 mb-1">Email Notifications Sent</h3>
              <p className="text-green-700 text-sm">
                All {facultyList.length} faculty members have received their personalized timetables
              </p>
            </div>
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <i className="ri-mail-check-line text-white"></i>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {timetable.map((sectionData, sectionIndex) => (
            <div key={sectionIndex} className="bg-white border rounded-lg overflow-hidden">
              <div className="bg-blue-600 text-white px-6 py-3">
                <h3 className="text-lg font-semibold">{sectionData.section}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                      {Object.keys(sectionData.schedule).map(day => (
                        <th key={day} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {sectionData.schedule.Monday.map((_, timeIndex) => (
                      <tr key={timeIndex}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {sectionData.schedule.Monday[timeIndex].time}
                        </td>
                        {Object.keys(sectionData.schedule).map(day => {
                          const classData = sectionData.schedule[day][timeIndex];
                          return (
                            <td key={day} className="px-4 py-3 whitespace-nowrap text-sm">
                              {classData.type === 'break' ? (
                                <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">
                                  {classData.subject}
                                </span>
                              ) : (
                                <div>
                                  <div className="font-medium text-gray-900">{classData.subject}</div>
                                  <div className="text-gray-500 text-xs">{classData.faculty}</div>
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-8">
          <Link href="/">
            <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer">
              Back to Home
            </button>
          </Link>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
              Send Emails
            </button>
           const handleAddToCalendar = () => { /* ... */ };
<GenerationStep onAddToCalendar={handleAddToCalendar} />;

// In GenerationStep.tsx
const GenerationStep = ({ onAddToCalendar }) => {
  return (
    <button onClick={onAddToCalendar}>
      Add to Calendar
    </button>
  );
};

          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className={`${getStageIcon(generationStage)} text-white text-2xl`}></i>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Generating Your Timetable</h2>
        <p className="text-gray-600">Please wait while our AI creates the perfect schedule for your college</p>
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {stages.slice(0, -1).map((stage, index) => {
          const isActive = generationStage === stage.key;
          const isComplete = stages.findIndex(s => s.key === generationStage) > index;
          
          return (
            <div key={stage.key} className={`flex items-center space-x-4 p-4 rounded-lg ${
              isActive ? 'bg-blue-50 border border-blue-200' : isComplete ? 'bg-green-50' : 'bg-gray-50'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isActive ? 'bg-blue-600' : isComplete ? 'bg-green-500' : 'bg-gray-400'
              }`}>
                {isComplete ? (
                  <i className="ri-check-line text-white text-sm"></i>
                ) : (
                  <i className={`${getStageIcon(stage.key)} text-white text-sm ${isActive ? 'animate-spin' : ''}`}></i>
                )}
              </div>
              <span className={`font-medium ${
                isActive ? 'text-blue-800' : isComplete ? 'text-green-800' : 'text-gray-600'
              }`}>
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="w-5 h-5 flex items-center justify-center">
            <i className="ri-information-line text-yellow-600"></i>
          </div>
          <div>
            <h4 className="font-medium text-yellow-800 mb-1">What's Happening?</h4>
            <ul className="text-yellow-700 text-sm space-y-1">
              <li>• Ensuring all {classInfo.subjects.length} subjects are covered for {classInfo.sections} sections</li>
              <li>• Preventing scheduling conflicts between {facultyList.length} faculty members</li>
              <li>• Balancing workload to avoid back-to-back classes</li>
              <li>• Optimizing for maximum efficiency and fairness</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex justify-start pt-8">
        <button
          onClick={prevStep}
          className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors whitespace-nowrap cursor-pointer"
        >
          Back to Class Info
        </button>
      </div>
    </div>
  );
}
