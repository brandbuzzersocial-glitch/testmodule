"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Loader2 } from "lucide-react";

const calculateScore = (answers: any) => {
  let score = 0;
  let total = 7;
  if (!answers) return { score: 0, total };
  if (answers["Sales & Lead Gen_mcq"] === "LinkedIn") score++;
  if (answers["Client Management_mcq"] === "Listen actively and validate their frustration") score++;
  if (answers["Content Creation_mcq"] === "3-7 seconds") score++;
  if (answers["Performance Marketing"]?.includes("Lead Generation (Instant Forms)")) score++;
  if (answers["SEO & Copywriting_mcq"] === "Bounce Rate") score++;
  if (answers["Brand Identity_mcq"] === "To improve legibility and focus") score++;
  if (answers["Final Challenge_mcq"] === "A clear offer and audience alignment") score++;
  return { score, total };
};

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch('/api/admin/candidates', {
        headers: { 'Authorization': `Bearer ${password}` }
      });
      
      if (!res.ok) {
        setError("Access Denied. Incorrect password.");
        setLoading(false);
        return;
      }
      
      const data = await res.json();
      if (data.candidates) {
        const formatted = data.candidates.map((c: any) => ({
          id: c.id,
          candidateInfo: { fullName: c.full_name, email: c.email, phone: c.phone },
          answers: c.answers,
          date: c.updated_at,
          status: c.status,
          currentStep: c.current_step
        }));
        setSubmissions(formatted);
      }
      setIsAuthenticated(true);
    } catch (err) {
      console.error('Failed to fetch candidates:', err);
      setError("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <Link href="/" className="absolute top-6 left-6 text-black hover:text-brand-orange transition-colors flex items-center gap-2 font-black uppercase tracking-wider">
          <ArrowLeft className="w-5 h-5" /> Back
        </Link>
        <div className="w-full max-w-md bg-white p-8 rounded-xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
          <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center border-2 border-black mx-auto mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black uppercase tracking-tight text-black mb-2">Restricted Access</h1>
          <p className="font-medium text-black/70 mb-8">Enter the master password to view candidates.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-bold text-center"
            />
            {error && <div className="text-red-500 font-bold text-sm bg-red-100 border-2 border-red-500 p-2 rounded-lg">{error}</div>}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full p-4 bg-black text-white font-black uppercase tracking-widest rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_#FF6B00] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_#FF6B00] transition-all flex justify-center items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Unlock Dashboard"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between border-b-4 border-black pb-6">
          <Link href="/" className="text-black hover:text-brand-orange transition-colors flex items-center gap-2 font-black uppercase tracking-wider">
            <ArrowLeft className="w-5 h-5" /> Back to Home
          </Link>
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-black uppercase tracking-tight text-black">Admin Dashboard</h1>
            <div className="px-3 py-1 bg-brand-orange text-white text-xs font-black uppercase tracking-widest border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              {submissions.length} Total
            </div>
          </div>
        </div>

        {submissions.length === 0 ? (
          <div className="bg-white p-12 rounded-xl text-center border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <p className="font-black uppercase text-xl text-black">No submissions yet.</p>
            <p className="font-medium mt-2 text-black/60">Complete an assessment to see data here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {submissions.map((sub: any) => {
              const { score, total } = calculateScore(sub.answers);
              return (
              <div key={sub.id} className="bg-white p-8 rounded-xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
                  <div>
                    <h2 className="text-3xl font-black uppercase tracking-tight text-black mb-2">{sub.candidateInfo.fullName || "Anonymous"}</h2>
                    <div className="flex flex-wrap gap-2 text-sm font-bold">
                      <span className="bg-black text-white px-3 py-1 rounded border-2 border-black">{sub.candidateInfo.email}</span>
                      <span className="bg-white text-black px-3 py-1 rounded border-2 border-black">{sub.candidateInfo.phone}</span>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <div className="text-xs font-black uppercase tracking-widest text-black/50 mb-2 border-b-2 border-black/10 pb-1">{new Date(sub.date).toLocaleString()}</div>
                    <div className="flex gap-2">
                      <div className="px-4 py-2 bg-brand-orange text-white font-black uppercase tracking-widest rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                        SCORE: {score}/{total}
                      </div>
                      {sub.status === 'Completed' ? (
                        <div className="inline-block px-4 py-2 bg-white text-black font-black uppercase tracking-widest rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_#10B981]">
                          {sub.status}
                        </div>
                      ) : (
                        <div className="inline-block px-4 py-2 bg-white text-black font-black uppercase tracking-widest rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                          {sub.status} (Step {sub.currentStep}/14)
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t-2 border-black/20 pt-8">
                  {/* Candidate Info Dump */}
                  <div>
                    <h3 className="font-black uppercase text-brand-orange text-lg mb-4 tracking-wider">Candidate Profile</h3>
                    <div className="space-y-3">
                      {Object.entries(sub.candidateInfo).map(([key, val]) => (
                        <div key={key} className="flex flex-col p-3 border-2 border-black/10 rounded-lg bg-black/5">
                          <span className="text-black/60 font-black uppercase text-xs tracking-widest">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <span className="font-bold text-lg">{val ? String(val) : "-"}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Answers Dump */}
                  <div>
                    <h3 className="font-black uppercase text-brand-orange text-lg mb-4 tracking-wider">Assessment Answers</h3>
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                      {Object.entries(sub.answers).map(([key, val]) => (
                        <div key={key} className="bg-white p-4 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                          <span className="font-black text-xs uppercase tracking-widest text-brand-orange block mb-2 border-b-2 border-black/10 pb-1">{key}</span>
                          <span className="font-medium whitespace-pre-wrap text-black">
                            {typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )})}
          </div>
        )}
      </div>
    </main>
  );
}
