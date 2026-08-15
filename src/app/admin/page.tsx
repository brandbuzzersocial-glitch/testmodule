"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AdminDashboard() {
  const [submissions, setSubmissions] = useState<any[]>([]);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const res = await fetch('/api/admin/candidates');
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
      } catch (err) {
        console.error('Failed to fetch candidates:', err);
      }
    };
    fetchCandidates();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <div className="flex items-center justify-between">
          <Link href="/" className="text-brand-blue hover:text-brand-orange transition-colors flex items-center gap-2 font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-brand-blue">Admin Dashboard</h1>
        </div>

        {submissions.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl shadow-sm text-center border border-gray-200">
            <p className="text-gray-500 text-lg">No submissions yet.</p>
            <p className="text-sm mt-2 text-gray-400">Complete an assessment to see data here.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {submissions.map((sub: any) => (
              <div key={sub.id} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-brand-black">{sub.candidateInfo.fullName || "Anonymous"}</h2>
                    <p className="text-gray-500">{sub.candidateInfo.email} • {sub.candidateInfo.phone}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400 mb-1">{new Date(sub.date).toLocaleString()}</div>
                    {sub.status === 'Completed' ? (
                      <div className="inline-block px-4 py-1 bg-green-100 text-green-700 font-bold rounded-full border border-green-200">
                        {sub.status}
                      </div>
                    ) : (
                      <div className="inline-block px-4 py-1 bg-brand-orange/10 text-brand-orange font-bold rounded-full border border-brand-orange/20">
                        {sub.status} (Step {sub.currentStep}/14)
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Candidate Info Dump */}
                  <div>
                    <h3 className="font-bold text-brand-blue border-b pb-2 mb-4">Candidate Profile</h3>
                    <div className="space-y-2 text-sm">
                      {Object.entries(sub.candidateInfo).map(([key, val]) => (
                        <div key={key} className="flex flex-col">
                          <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                          <span className="font-medium">{val ? String(val) : "-"}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Answers Dump */}
                  <div>
                    <h3 className="font-bold text-brand-blue border-b pb-2 mb-4">Assessment Answers</h3>
                    <div className="space-y-4 text-sm max-h-[400px] overflow-y-auto pr-2">
                      {Object.entries(sub.answers).map(([key, val]) => (
                        <div key={key} className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                          <span className="text-gray-500 block mb-1 font-mono text-xs">{key}</span>
                          <span className="font-medium whitespace-pre-wrap">
                            {typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
