import { useState } from 'react';
import { RecorderButton } from './components/RecorderButton';

function App() {
  const [role, setRole] = useState<'Nurse' | 'Doctor' | null>(null);

  // Role Selection Screen
  if (!role) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
          <h1 className="text-3xl font-black text-blue-900 mb-2">Clinique AI</h1>
          <p className="text-slate-500 mb-8 font-medium">Montreal Hackathon Demo</p>
          <div className="flex gap-6">
            <button 
              onClick={() => setRole('Nurse')}
              className="group flex flex-col items-center p-6 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-2xl transition-all"
            >
              <span className="text-3xl mb-2">📋</span>
              <span className="font-bold">Nurse Intake</span>
            </button>
            <button 
              onClick={() => setRole('Doctor')}
              className="group flex flex-col items-center p-6 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-2xl transition-all"
            >
              <span className="text-3xl mb-2">🩺</span>
              <span className="font-bold">Doctor Exam</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <span className="font-black text-blue-900 text-xl tracking-tight">Clinique AI</span>
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest">
            Mode: {role}
          </span>
          <button onClick={() => setRole(null)} className="text-sm font-bold text-slate-400 hover:text-red-500">Log Out</button>
        </div>
      </nav>

      <main className="p-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
          <header className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Patient: Jean-Pierre Tremblay</h2>
            <p className="text-slate-400 font-mono text-sm">RAMQ: TREM 1234 5678</p>
          </header>

          {role === 'Nurse' ? (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-700 underline decoration-blue-200 underline-offset-4">Vital Signs Intake</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="BP (e.g. 120/80)" className="p-3 border rounded-xl bg-slate-50" />
                <input type="text" placeholder="Temp (°C)" className="p-3 border rounded-xl bg-slate-50" />
              </div>
              <button className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-md">Save & Sync to Doctor</button>
            </div>
          ) : (
            <div className="space-y-6">
              <h3 className="font-bold text-slate-700 underline decoration-blue-200 underline-offset-4">AI Physical Exam Scribe</h3>
              <RecorderButton />
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 min-h-[150px]">
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">Live SOAP Note Preview</p>
                <p className="text-slate-400 italic text-sm">Start speaking to generate clinical note...</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
