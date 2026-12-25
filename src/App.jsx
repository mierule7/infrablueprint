import { useStore } from './store';
import { useState } from 'react';
import { topics } from './data/index'; // Import the module menu
import Guide from './components/Guide';
import ExamMode from './components/ExamMode';

function App() {
  const [selectedModuleId, setSelectedModuleId] = useState(1);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [mode, setMode] = useState('learn');

  const completedModules = useStore((state) => state.completedModules);
  const examScores = useStore((state) => state.examScores);

  const allModules = topics.flatMap(topic => topic.modules);
  const currentModule = allModules.find(m => m.id === selectedModuleId);

  // Reset the view when the user changes the module
  const handleModuleChange = (e) => {
    setSelectedModuleId(Number(e.target.value));
    setCurrentStepIndex(0);
    setMode('learn');
  };

  if (mode === 'exam') {
     return (
       <div className="h-screen w-screen flex flex-col bg-gray-900 text-white font-mono">
         <header className="p-4 border-b border-gray-700 flex flex-wrap gap-2 justify-between items-center">
           <h1 className="text-xl font-bold text-blue-400">InfraBlueprint: Exam Mode</h1>
           <button onClick={() => setMode('learn')} className="text-gray-400 hover:text-white">✕ Exit Exam</button>
         </header>
         <div className="flex-1 bg-gray-800 m-2 rounded-lg border border-gray-700 overflow-hidden">
           <ExamMode 
             examData={currentModule.data.exam} 
             moduleId={currentModule.id}  // <--- ADD THIS
             onExit={() => setMode('learn')} 
           />
         </div>
       </div>
     );
   }

  return (
    <div className="h-screen w-screen flex flex-col bg-gray-900 text-white font-mono">
         <header className="p-4 border-b border-gray-700 flex flex-wrap gap-2 justify-between items-center">
     <div className="flex flex-wrap items-center gap-4">
       <h1 className="text-xl font-bold text-blue-400">InfraBlueprint</h1>
       
       <select 
         value={selectedModuleId} 
         onChange={handleModuleChange}
         className="bg-gray-800 border border-gray-600 text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 cursor-pointer"
       >
         {topics.map((topic) => (
           <optgroup key={topic.name} label={topic.name} className="text-gray-400 font-bold bg-gray-900">
             {topic.modules.map((mod) => (
              <option key={mod.id} value={mod.id} disabled={mod.data === null}>
                {completedModules.includes(mod.id)
                  ? `✅ ${mod.title} — ${examScores[mod.id]?.score}/${examScores[mod.id]?.total}`
                  : mod.title}
              </option>
             ))}
           </optgroup>
         ))}
       </select>
     </div>

     {/* Progress Badge */}
     <div className="flex items-center gap-4">
       <div className="text-sm text-gray-400">
         Progress: <span className="text-green-400 font-bold">{completedModules.length}</span> / {topics.reduce((acc, t) => acc + t.modules.filter(m => m.data !== null).length, 0)} Modules
       </div>
     </div>
   </header>

      <Guide
        key={currentModule.id}
        data={currentModule.data}
        index={currentStepIndex}
        setIndex={setCurrentStepIndex}
        onQuiz={() => setMode('exam')}
      />
    </div>
  );
}

export default App;