import { useState } from "react";
import { useAssessment } from "@/context/AssessmentContext";

export default function Section1() {
  const { setAnswer, state } = useAssessment();

  return (
    <div className="space-y-8">
      <div className="bg-brand-blue/5 p-6 rounded-xl border border-brand-blue/10">
        <h3 className="font-bold text-sm text-brand-orange mb-2">SITUATION</h3>
        <p className="text-gray-800 dark:text-gray-200">
          A restaurant approaches Brand Buzzer and says: "We want more Instagram followers."
        </p>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-xl font-bold">What would you ask before accepting this as the actual marketing objective?</h2>
        <p className="text-sm text-gray-500">Select all that apply.</p>
        
        {/* We would build a reusable checkbox component here, but for now just a placeholder */}
        <div className="space-y-2">
          {["What is your target audience?", "What business outcome do you want?", "What is your current monthly footfall?", "What is your average order value?", "How many followers do you want?", "What is your current customer acquisition strategy?"].map(opt => (
            <label key={opt} className="flex items-center gap-3 p-4 border rounded-lg hover:border-brand-orange cursor-pointer transition-colors bg-white dark:bg-brand-blue-900/40">
              <input type="checkbox" className="w-5 h-5 accent-brand-orange rounded" />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
