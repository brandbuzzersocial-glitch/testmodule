"use client";

import { useAssessment } from "@/context/AssessmentContext";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, User, CheckCircle2, ChevronRight, ChevronLeft, LayoutDashboard, Bookmark, Moon, Sun } from "lucide-react";
import BrandBuzzerIntro from "./sections/BrandBuzzerIntro";
import Section1 from "./sections/Section1";
import Section2 from "./sections/Section2";
import Section4 from "./sections/Section4";
import Section7 from "./sections/Section7";

const GenericSection = ({ title, scenario, question, type = "textarea", options = [], mcqQuestion, mcqOptions = [] }: any) => {
  const { state, setAnswer } = useAssessment();
  const answer = state.answers[title] || "";

  return (
    <div className="space-y-8">
      {scenario && (
        <div className="bg-white p-6 md:p-8 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-sm uppercase tracking-widest text-brand-orange mb-3">SITUATION</h3>
          <p className="font-medium text-lg leading-relaxed text-black">{scenario}</p>
        </div>
      )}
      
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black">{question}</h2>
        
        {type === "textarea" && (
          <textarea 
            value={answer}
            onChange={(e) => setAnswer(title, e.target.value)}
            rows={5} 
            placeholder="Type your strategy here..." 
            className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium resize-none mt-4"
          />
        )}

        {type === "multiselect" && (
          <div className="space-y-3 mt-6">
            {options.map((opt: string) => {
              const isSelected = Array.isArray(answer) ? answer.includes(opt) : false;
              return (
                <label key={opt} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${isSelected ? 'border-brand-orange shadow-[4px_4px_0px_0px_#FF6B00]' : 'border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}>
                  <input 
                    type="checkbox" 
                    checked={isSelected}
                    onChange={(e) => {
                      const newAns = e.target.checked 
                        ? [...(Array.isArray(answer) ? answer : []), opt] 
                        : (Array.isArray(answer) ? answer : []).filter(a => a !== opt);
                      setAnswer(title, newAns);
                    }}
                    className="w-6 h-6 accent-brand-orange border-2 border-black rounded" 
                  />
                  <span className="font-medium text-lg text-black">{opt}</span>
                </label>
              );
            })}
          </div>
        )}

        {/* Secondary MCQ Block */}
        {mcqQuestion && (
          <div className="mt-12 pt-8 border-t-2 border-black/20">
            <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black mb-4">{mcqQuestion}</h2>
            <div className="space-y-3">
              {mcqOptions.map((opt: string) => {
                const mcqAnswerKey = `${title}_mcq`;
                const isSelected = state.answers[mcqAnswerKey] === opt;
                return (
                  <label key={opt} className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${isSelected ? 'border-brand-orange shadow-[4px_4px_0px_0px_#FF6B00]' : 'border-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'}`}>
                    <input 
                      type="radio" 
                      name={mcqAnswerKey}
                      checked={isSelected}
                      onChange={() => setAnswer(mcqAnswerKey, opt)}
                      className="w-6 h-6 accent-brand-orange border-2 border-black" 
                    />
                    <span className="font-medium text-lg text-black">{opt}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const sections = [
  { id: "intro", title: "Understand Brand Buzzer", component: BrandBuzzerIntro },
  { id: "sec1", title: "Business Fundamentals", component: () => <GenericSection title="Business Fundamentals" type="multiselect" scenario="A restaurant approaches Brand Buzzer and says: 'We want more Instagram followers.'" question="What would you ask before accepting this as the actual marketing objective?" options={["What is your target audience?", "What business outcome do you actually want?", "What is your current monthly footfall?", "What is your average order value?", "How many followers do you want?"]} /> },
  { id: "sec2", title: "Digital Marketing", component: Section2 },
  { id: "sec3", title: "Sales & Lead Gen", component: () => <GenericSection title="Sales & Lead Gen" type="textarea" scenario="You have been tasked with generating B2B leads for our website development service. You have a budget of $0." question="Outline a 3-step strategy to generate 5 qualified meetings this week." mcqQuestion="Which platform traditionally yields the highest B2B conversion rate?" mcqOptions={["TikTok", "LinkedIn", "Snapchat", "Pinterest"]} /> },
  { id: "sec4", title: "Project Management", component: Section4 },
  { id: "sec5", title: "Client Management", component: () => <GenericSection title="Client Management" type="textarea" scenario="A client emails you at 10:00 PM on a Friday furious that their ad campaign is 'wasting money' and demands you pause it immediately." question="Draft your exact email reply." mcqQuestion="When a client is angry over the phone, what is the best first step?" mcqOptions={["Explain logically why they are wrong", "Listen actively and validate their frustration", "Offer a refund immediately", "Transfer them to another team"]} /> },
  { id: "sec_content", title: "Content Creation", component: () => <GenericSection title="Content Creation" type="textarea" scenario="We are filming an Instagram Reel for a luxury real estate broker in Dubai. The goal is to get wealthy expats to book a viewing." question="Write 3 viral 'hooks' (the first 3 seconds of the script) to grab their attention." mcqQuestion="What is currently the optimal length for an Instagram Reel to maximize average watch time percentage?" mcqOptions={["3-7 seconds", "15-30 seconds", "1-2 minutes", "3+ minutes"]} /> },
  { id: "sec_ads", title: "Performance Marketing", component: () => <GenericSection title="Performance Marketing" type="multiselect" scenario="You are launching a Meta Ads campaign for a local gym. You have a $500 monthly budget." question="What should be your primary campaign objective in the Ads Manager?" options={["Brand Awareness", "Lead Generation (Instant Forms)", "Traffic to Website", "Page Likes", "Engagement"]} /> },
  { id: "sec_seo", title: "SEO & Copywriting", component: () => <GenericSection title="SEO & Copywriting" type="textarea" scenario="A client needs a landing page headline for their new 'AI Video Editing' software." question="Write 3 different headlines: One focusing on speed, one on cost, and one on quality." mcqQuestion="Which metric is the most direct indicator of a successful landing page headline?" mcqOptions={["Bounce Rate", "Word Count", "Keyword Density", "Font Size"]} /> },
  { id: "sec6", title: "AI Application", component: () => <GenericSection title="AI Application" type="textarea" scenario="We need to generate 30 social media posts for a real estate client." question="Write the exact prompt you would feed into ChatGPT to get high-quality, non-generic results." /> },
  { id: "sec7", title: "AI Automation", component: Section7 },
  { id: "sec8", title: "Crisis Management", component: () => <GenericSection title="Crisis Management" type="multiselect" scenario="A negative PR review of a client goes viral on Twitter." question="What are your immediate first 3 actions?" options={["Delete the comments immediately", "Draft an official apology statement", "Pause all scheduled promotional posts", "Ignore it until it blows over", "Identify the root cause of the complaint"]} /> },
  { id: "sec_branding", title: "Brand Identity", component: () => <GenericSection title="Brand Identity" type="textarea" scenario="A client says: 'Make the logo bigger and make it pop' on a minimalist social media post." question="How do you professionally push back while keeping the client happy?" mcqQuestion="What is the primary purpose of negative space (white space) in brand design?" mcqOptions={["To save printer ink", "To improve legibility and focus", "To make the file size smaller", "To trick the client into paying for nothing"]} /> },
  { id: "final", title: "Final Challenge", component: () => <GenericSection title="Final Challenge" type="textarea" scenario="You are the lead on a new account. The client wants to launch a new product in 7 days, but the assets aren't ready." question="How do you handle the launch timeline and client expectations?" mcqQuestion="What is the most critical element of a successful product launch?" mcqOptions={["A massive ad budget", "Perfect 4K graphics", "A clear offer and audience alignment", "Posting 10 times a day"]} /> },
  { id: "submit", title: "Submission", component: () => {
    return (
      <div className="text-center py-20 border-2 border-black p-12 rounded-xl bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <h1 className="text-4xl font-black uppercase tracking-tight mb-4">Assessment Complete</h1>
        <p className="text-xl font-medium mb-8">Your responses have been successfully submitted for review.</p>
        <button onClick={() => window.location.href = '/admin'} className="px-8 py-3 bg-brand-orange text-white font-bold rounded-lg uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
          View Dashboard
        </button>
      </div>
    );
  } },
];

export default function AssessmentPage() {
  const { state, nextStep, prevStep, setStep } = useAssessment();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (window.innerWidth >= 768) {
      setSidebarOpen(true);
    }
    // If no candidate info, redirect back
    if (!state.candidateInfo.fullName) {
      router.push("/candidate-info");
    }
  }, []);

  if (!mounted) return null;

  const currentStep = Math.min(state.currentStep, sections.length - 1);
  const CurrentComponent = sections[currentStep].component;
  const progress = Math.round((currentStep / (sections.length - 1)) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-white text-black font-sans overflow-hidden h-screen">
      
      {/* Top Header */}
      <header className="h-16 border-b-2 border-black flex items-center justify-between px-4 lg:px-6 bg-white z-50 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-black hover:text-white border-2 border-transparent hover:border-black rounded-lg transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 font-black text-xl tracking-tighter uppercase">
            <div className="w-8 h-8 bg-black text-white flex items-center justify-center rounded-sm">BB</div>
            <span className="hidden sm:inline">Academy Assessment</span>
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-8 relative group">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-black/50 group-hover:text-black transition-colors" />
          <input type="text" placeholder="Search modules... (Ctrl K)" className="w-full pl-10 pr-4 py-2 border-2 border-black rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-brand-orange transition-shadow" />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 border-2 border-black rounded-full text-sm font-bold bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            <CheckCircle2 className="w-4 h-4 text-brand-orange" />
            <span>{currentStep} / {sections.length - 1} ({progress}%)</span>
          </div>
          <button className="w-10 h-10 border-2 border-black rounded-full flex items-center justify-center bg-brand-orange text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all">
            <User className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Left Sidebar Overlay for Mobile */}
        {sidebarOpen && (
          <div 
            className="md:hidden absolute inset-0 bg-black/50 z-30" 
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Left Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="absolute md:relative z-40 h-full border-r-2 border-black bg-white flex flex-col shrink-0 overflow-hidden"
            >
              <div className="p-4 border-b-2 border-black bg-black text-white">
                <div className="font-bold uppercase tracking-widest text-xs opacity-70 mb-1">Candidate Profile</div>
                <div className="font-bold flex justify-between items-center">
                  <span>{state.candidateInfo.fullName || "Unregistered"}</span>
                  <button className="text-xs border border-white/30 px-2 py-1 rounded hover:bg-white hover:text-black transition-colors">Edit</button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-1">
                {sections.map((sec, index) => {
                  const isActive = index === currentStep;
                  const isCompleted = index < currentStep;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => setStep(index)}
                      className={`w-full text-left px-4 py-3 rounded-lg border-2 font-medium transition-all flex items-center justify-between group ${
                        isActive 
                          ? "border-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] translate-y-[-1px] text-black" 
                          : "border-transparent hover:border-black/20 text-black/70 hover:text-black"
                      }`}
                    >
                      <span className="truncate pr-2">{index === sections.length - 1 ? sec.title : `${index}. ${sec.title}`}</span>
                      {isCompleted && !isActive && <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Content Workspace */}
        <main className="flex-1 flex flex-col bg-white overflow-hidden relative">
          
          {/* Breadcrumbs Bar */}
          <div className="h-12 border-b-2 border-black flex items-center justify-between px-6 bg-white shrink-0">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
              <span className="text-black/50 hover:text-black cursor-pointer">Assessment</span>
              <span className="text-black/30">/</span>
              <span className="text-brand-orange">{sections[currentStep].title}</span>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 text-xs font-bold uppercase border-2 border-black px-3 py-1 rounded-full hover:bg-black hover:text-white transition-colors">
                <Bookmark className="w-3 h-3" /> Save
              </button>
            </div>
          </div>

          {/* Actual Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">
            <div className="max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <CurrentComponent />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Pagination */}
          {currentStep < sections.length - 1 && (
            <div className="border-t-2 border-black bg-white p-3 md:p-4 flex items-center justify-between shrink-0 gap-2">
              <button 
                onClick={prevStep} 
                disabled={currentStep === 0}
                className="group flex items-center justify-center gap-1 md:gap-2 px-3 md:px-6 py-2 md:py-3 border-2 border-black font-bold uppercase disabled:opacity-30 hover:bg-black hover:text-white transition-colors rounded-lg text-xs md:text-base flex-1 md:flex-none"
              >
                <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
                <span>Previous</span>
              </button>

              <button 
                onClick={nextStep}
                className="group flex items-center justify-center gap-1 md:gap-2 px-4 md:px-8 py-2 md:py-3 bg-brand-orange text-white border-2 border-black font-bold uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all rounded-lg text-xs md:text-base flex-1 md:flex-none"
              >
                <span>{currentStep === sections.length - 2 ? "Submit" : "Next"}</span>
                <ChevronRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
