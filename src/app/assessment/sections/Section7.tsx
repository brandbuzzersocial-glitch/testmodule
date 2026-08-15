import { useState } from "react";
import { useAssessment } from "@/context/AssessmentContext";
import { Plus, ArrowDown } from "lucide-react";

export default function Section7() {
  const { setAnswer, state } = useAssessment();
  const [workflow, setWorkflow] = useState<string[]>([]);
  
  const modules = [
    "Gmail", "WhatsApp", "CRM", "AI", "Google Sheets", "Calendar", "Project Management", "Email", "Analytics"
  ];

  const addModule = (mod: string) => {
    const newWorkflow = [...workflow, mod];
    setWorkflow(newWorkflow);
    setAnswer("sec7_workflow", newWorkflow);
  };

  const removeModule = (index: number) => {
    const newWorkflow = workflow.filter((_, i) => i !== index);
    setWorkflow(newWorkflow);
    setAnswer("sec7_workflow", newWorkflow);
  };

  return (
    <div className="space-y-10">
      <div className="bg-brand-blue/5 p-6 rounded-xl border border-brand-blue/10">
        <h3 className="font-bold text-sm text-brand-orange mb-2">YOUR TASK</h3>
        <p className="text-gray-800 dark:text-gray-200">
          Build an AI-powered lead management workflow for Brand Buzzer by connecting the modules below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-bold mb-4">Available Modules</h3>
          <div className="flex flex-wrap gap-2">
            {modules.map(mod => (
              <button
                key={mod}
                onClick={() => addModule(mod)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-brand-blue-800 border border-gray-200 dark:border-brand-blue-700 rounded-lg hover:border-brand-orange hover:text-brand-orange transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                {mod}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-4">Your Workflow</h3>
          <div className="bg-gray-50 dark:bg-brand-blue-900/40 p-6 rounded-xl border border-gray-200 dark:border-brand-blue-800 min-h-[300px] flex flex-col items-center">
            {workflow.length === 0 ? (
              <p className="text-gray-400 my-auto text-center">Click modules to add them to your workflow.</p>
            ) : (
              workflow.map((mod, index) => (
                <div key={`${mod}-${index}`} className="flex flex-col items-center">
                  <div 
                    className="px-6 py-3 bg-brand-blue text-white rounded-lg shadow-md flex items-center justify-between min-w-[200px]"
                  >
                    <span className="font-bold">{mod}</span>
                    <button onClick={() => removeModule(index)} className="text-white/50 hover:text-white text-sm ml-4">
                      ✕
                    </button>
                  </div>
                  {index < workflow.length - 1 && (
                    <ArrowDown className="w-6 h-6 text-brand-orange my-2" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Explain why you designed the workflow this way.</h2>
        <textarea 
          rows={5}
          className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-blue-900/40 focus:ring-2 focus:ring-brand-orange outline-none"
          onChange={(e) => setAnswer("sec7_explanation", e.target.value)}
          defaultValue={state.answers["sec7_explanation"] || ""}
        ></textarea>
      </div>
    </div>
  );
}
