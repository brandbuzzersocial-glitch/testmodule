import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, PenTool, CheckCircle, Send, Target, BarChart, ChevronRight } from "lucide-react";

const workflowSteps = [
  { id: "lead", title: "LEAD", desc: "A potential client reaches out.", icon: Search },
  { id: "discovery", title: "DISCOVERY", desc: "We uncover their real business problems.", icon: Target },
  { id: "proposal", title: "PROPOSAL", desc: "We pitch a tailored strategy.", icon: PenTool },
  { id: "onboarding", title: "ONBOARDING", desc: "Setting expectations and timelines.", icon: CheckCircle },
  { id: "strategy", title: "STRATEGY", desc: "Crafting the core messaging.", icon: BarChart },
  { id: "content", title: "CONTENT", desc: "Design & copywriting.", icon: PenTool },
  { id: "approval", title: "CLIENT APPROVAL", desc: "Revisions and sign-off.", icon: CheckCircle },
  { id: "publishing", title: "PUBLISHING", desc: "Content goes live.", icon: Send },
  { id: "advertising", title: "ADVERTISING", desc: "Running Meta & Google Ads.", icon: Target },
  { id: "reporting", title: "REPORTING", desc: "Analyzing results and ROI.", icon: BarChart },
  { id: "retention", title: "RETENTION", desc: "Upselling and keeping the client.", icon: CheckCircle },
];

export default function BrandBuzzerIntro() {
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      <div className="bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-black">What We Do</h2>
        <div className="flex flex-wrap gap-3">
          {["Social Media Management", "Performance Marketing", "Website Development", "Branding & Packaging", "Content Creation", "Influencer Marketing", "PR", "Marketing Consultancy"].map(service => (
            <span key={service} className="px-4 py-2 bg-white rounded-full text-sm font-bold border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black">
              {service}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white border-2 border-brand-orange shadow-[4px_4px_0px_0px_#FF6B00] rounded-xl p-8 mb-8">
        <h2 className="text-2xl font-black uppercase tracking-tight mb-4 text-brand-orange">Typical Client Categories</h2>
        <div className="flex flex-wrap gap-3">
          {["Hospitality", "Restaurants & Food", "Education", "Retail", "D2C / E-commerce", "Real Estate", "Travel", "Lifestyle", "Local Businesses"].map(client => (
            <span key={client} className="px-4 py-2 bg-white rounded-full text-sm font-bold border-2 border-brand-orange shadow-[2px_2px_0px_0px_#FF6B00] text-brand-orange">
              {client}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-8 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-2xl font-black uppercase tracking-tight mb-2 text-black">The Agency Workflow</h2>
        <p className="font-medium text-black/70 mb-6">Click each stage to reveal what happens.</p>
        
        <div className="flex flex-wrap items-center justify-center gap-2">
          {workflowSteps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => setActiveStep(step.id)}
                className={`relative px-4 py-3 rounded-lg font-bold transition-all border-2 ${
                  activeStep === step.id 
                    ? "bg-brand-orange text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scale-105" 
                    : "bg-white text-black border-black hover:bg-black hover:text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                {step.title}
              </button>
              {index < workflowSteps.length - 1 && (
                <ChevronRight className="w-5 h-5 text-black mx-1" />
              )}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeStep && (
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-12 p-6 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-start gap-4"
            >
              {(() => {
                const step = workflowSteps.find(s => s.id === activeStep);
                if (!step) return null;
                const Icon = step.icon;
                return (
                  <>
                    <div className="bg-brand-orange text-white p-3 border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight">{step.title}</h3>
                      <p className="font-medium text-lg text-black/70 mt-1">{step.desc}</p>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-center py-8">
        <h3 className="text-3xl font-black uppercase tracking-tighter text-black">
          "Now imagine you are part of this system."
        </h3>
      </div>
    </div>
  );
}
