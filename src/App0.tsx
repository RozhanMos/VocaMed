import { useState, useEffect } from 'react';
import { RecorderButton } from './RecorderButton'; // Ensure this path is correct

export default function App() {
  const [role, setRole] = useState<'Nurse' | 'Doctor' | null>(null);
  const [patients, setPatients] = useState<any[]>([]);
  const [activePatient, setActivePatient] = useState<any>(null);

  // 1. Fetching Logic (Member A's Backend)
  const fetchList = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/patients");
      const data = await res.json();
      setPatients(data.data || []); // Access the 'data' key from your FastAPI response
    } catch (e) { console.error("Fetch error", e); }
  };

  useEffect(() => { if (role) fetchList(); }, [role]);

  // --- ROLE SELECTION SCREEN ---
  if (!role) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
         {/* Your existing Role Selection UI code goes here */}
         <button onClick={() => setRole('Nurse')}>Nurse</button>
         <button onClick={() => setRole('Doctor')}>Doctor</button>
      </div>
    );
  }

  // --- MAIN DASHBOARD ---
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <span className="font-black text-blue-900 text-xl">VocaMed {role}</span>
        <button onClick={() => setRole(null)} className="text-sm font-bold text-slate-400">Log Out</button>
      </nav>

      <main className="p-8 max-w-4xl mx-auto">
        {role === 'Nurse' ? (
          /* --- NURSE VIEW: ADMISSION --- */
          <section>
             <h2 className="text-2xl font-bold mb-4">Patient Admission</h2>
             {/* PASTE YOUR REGISTRATION FORM CODE HERE (Name, RAMQ, Vitals) */}
          </section>
        ) : (
          /* --- DOCTOR VIEW: WAITING ROOM --- */
          <section>
            <h2 className="text-2xl font-bold mb-4">Waiting Room</h2>
            <div className="grid gap-4">
              {patients.map(p => (
                <div key={p.id} className="p-4 bg-white rounded-xl shadow-sm border flex justify-between items-center">
                  <div>
                    <p className="font-bold">{p.patient_name}</p>
                    <p className="text-sm text-slate-500">RAMQ: {p.ramq_number}</p>
                  </div>
                  <button 
                    onClick={() => setActivePatient(p)}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold"
                  >
                    🩺 Start Exam
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* --- DOCTOR EXAM MODAL --- */}
      {activePatient && (
        <div className="fixed inset-0 bg-blue-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl relative">
            <button onClick={() => setActivePatient(null)} className="absolute top-4 right-4 text-slate-400">✕</button>
            <header className="mb-6">
              <h2 className="text-xl font-black text-slate-800">Exam: {activePatient.patient_name}</h2>
              <p className="text-slate-400 text-sm">Recording clinical observations...</p>
            </header>
            
            <RecorderButton patientId={activePatient.id} />
          </div>
        </div>
      )}
    </div>
  );
}
