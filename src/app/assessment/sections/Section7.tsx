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
      <div className="bg-white p-6 rounded-xl border-2 border-brand-orange shadow-[4px_4px_0px_0px_#FF6B00]">
        <h3 className="font-black text-sm uppercase tracking-widest text-brand-orange mb-2">YOUR TASK</h3>
        <p className="font-medium text-lg text-black">
          Build an AI-powered lead management workflow for Brand Buzzer by connecting the modules below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-black text-lg uppercase tracking-tight text-black mb-4">Available Modules</h3>
          <div className="flex flex-wrap gap-3">
            {modules.map(mod => (
              <button
                key={mod}
                onClick={() => addModule(mod)}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-black rounded-lg hover:border-brand-orange hover:text-brand-orange hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black font-bold"
              >
                <Plus className="w-4 h-4" />
                {mod}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-black text-lg uppercase tracking-tight text-black mb-4">Your Workflow</h3>
          <div className="bg-white p-6 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[300px] flex flex-col items-center">
            {workflow.length === 0 ? (
              <p className="text-black/50 font-bold uppercase tracking-wider my-auto text-center">Click modules to add them to your workflow.</p>
            ) : (
              workflow.map((mod, index) => (
                <div key={`${mod}-${index}`} className="flex flex-col items-center">
                  <div 
                    className="px-6 py-3 bg-brand-orange border-2 border-black text-white rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between min-w-[200px]"
                  >
                    <span className="font-black tracking-wide uppercase">{mod}</span>
                    <button onClick={() => removeModule(index)} className="text-black hover:text-white bg-white hover:bg-black border-2 border-black rounded-full w-6 h-6 flex items-center justify-center font-bold text-sm ml-4 transition-colors">
                      ✕
                    </button>
                  </div>
                  {index < workflow.length - 1 && (
                    <ArrowDown className="w-8 h-8 text-black my-3" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black mb-4">Explain why you designed the workflow this way.</h2>
        <textarea 
          rows={5}
          className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium resize-none"
          onChange={(e) => setAnswer("sec7_explanation", e.target.value)}
          defaultValue={state.answers["sec7_explanation"] || ""}
        ></textarea>
      </div>
    </div>
  );
}
