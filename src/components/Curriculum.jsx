import { useState } from 'react';

export default function Curriculum({ curriculum, isEnrolled, completedLessons, onToggleLesson }) {
  const [openSection, setOpenSection] = useState(0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Ders İçeriği</h2>
      <div className="border rounded-xl divide-y overflow-hidden">
        {curriculum.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-gray-50">
            <button 
              onClick={() => setOpenSection(openSection === sectionIndex ? -1 : sectionIndex)}
              className="w-full flex justify-between items-center p-4 hover:bg-gray-100 transition text-left"
            >
              <span className="font-bold text-gray-700">{section.section}</span>
              <span className="text-gray-500 text-sm">{openSection === sectionIndex ? '➖' : '➕'}</span>
            </button>
            
            {openSection === sectionIndex && (
              <div className="bg-white p-4 space-y-2 border-t">
                {section.lessons.map((lesson, lessonIndex) => {
                  const lessonId = `${sectionIndex}-${lessonIndex}`;
                  const isCompleted = completedLessons.includes('all') || completedLessons.includes(lessonId);

                  return (
                    <div key={lessonIndex} className={`flex items-center justify-between group p-3 rounded transition ${isCompleted ? 'bg-green-50 border border-green-100' : 'hover:bg-gray-50'}`}>
                      <div className="flex items-center gap-3 text-gray-700">
                        <span className={`text-xs ${isCompleted ? 'text-green-500' : 'text-blue-500'}`}>
                          {isCompleted ? '✔' : '▶'}
                        </span>
                        <span className={isCompleted ? 'line-through text-gray-400' : ''}>{lesson}</span>
                      </div>
                      
                      {isEnrolled && (
                        <button 
                          onClick={() => onToggleLesson(lessonId)}
                          className={`text-xs px-3 py-1 rounded-full font-bold transition flex items-center gap-1 ${
                            isCompleted 
                              ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                              : 'bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600'
                          }`}
                        >
                          {isCompleted ? "✓ Tamamlandı" : "○ Tamamla"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}