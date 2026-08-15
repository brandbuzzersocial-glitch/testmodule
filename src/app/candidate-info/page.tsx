"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAssessment } from "@/context/AssessmentContext";

export default function CandidateInfoPage() {
  const router = useRouter();
  const { setCandidateInfo } = useAssessment();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCandidateInfo(formData);
    router.push("/assessment");
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 relative bg-white">
      <div className="max-w-2xl mx-auto space-y-8 mt-10">
        
        <div className="flex items-center justify-between">
          <Link href="/" className="text-black hover:text-brand-orange transition-colors flex items-center gap-2 font-bold uppercase tracking-wider text-sm">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="text-sm font-black text-black/50 tracking-wider">SECURE PORTAL</div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-12 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-black"
        >
          <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-2 text-black">Candidate Verification</h1>
          <p className="text-black/70 font-medium mb-10 text-lg">Please confirm your identity to unlock the assessment dashboard.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2 text-black">Full Name *</label>
              <input required type="text" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="e.g. Sarah Jenkins" className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium" />
            </div>
            
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2 text-black">Work Email *</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="sarah@brandbuzzer.com" className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium" />
            </div>
            
            <div>
              <label className="block text-sm font-black uppercase tracking-wider mb-2 text-black">Phone Number *</label>
              <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium" />
            </div>

            <div className="pt-8">
              <button type="submit" className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xl font-black uppercase tracking-widest py-5 px-8 rounded-xl transition-all">
                Unlock Dashboard
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
