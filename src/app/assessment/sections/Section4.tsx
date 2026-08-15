import { useState } from "react";
import { useAssessment } from "@/context/AssessmentContext";

export default function Section4() {
  const { setAnswer, state } = useAssessment();
  const [tasks, setTasks] = useState([
    { id: "t1", title: "Content strategy", status: "todo" },
    { id: "t2", title: "Shoot planning", status: "todo" },
    { id: "t3", title: "Script writing", status: "todo" },
    { id: "t4", title: "Shoot", status: "todo" },
    { id: "t5", title: "Editing", status: "todo" },
    { id: "t6", title: "Client approval", status: "todo" },
    { id: "t7", title: "Design", status: "todo" },
    { id: "t8", title: "Caption writing", status: "todo" },
    { id: "t9", title: "Scheduling", status: "todo" },
    { id: "t10", title: "Ads setup", status: "todo" },
    { id: "t11", title: "Campaign launch", status: "todo" },
    { id: "t12", title: "Reporting", status: "todo" },
  ]);

  const columns = [
    { id: "todo", title: "TO DO" },
    { id: "inprogress", title: "IN PROGRESS" },
    { id: "waiting", title: "WAITING FOR CLIENT" },
    { id: "completed", title: "COMPLETED" },
  ];

  const moveTask = (taskId: string, newStatus: string) => {
    const newTasks = tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t);
    setTasks(newTasks);
    setAnswer("sec4_kanban", newTasks);
  };

  return (
    <div className="space-y-10">
      <div className="bg-white p-6 rounded-xl border-2 border-brand-orange shadow-[4px_4px_0px_0px_#FF6B00]">
        <h3 className="font-black text-sm uppercase tracking-widest text-brand-orange mb-2">CLIENT: Hotel Mahadev Villa</h3>
        <p className="font-medium text-lg text-black">
          Monthly deliverables: 12 Reels, 8 Static Posts, 4 Carousels, Meta Ads, Google Business Profile, Monthly Report, Website Updates.
          Campaign deadline: 15 days.
        </p>
      </div>

      <div>
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black mb-4">Interactive Task Board</h2>
        <p className="mb-6 font-medium text-lg text-black bg-brand-orange/10 p-4 border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Move tasks to the appropriate columns to create a project plan. (Click a task to move it)
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {columns.map(col => (
            <div key={col.id} className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[300px]">
              <h3 className="font-black text-sm mb-4 text-brand-orange uppercase tracking-widest border-b-2 border-black pb-2">{col.title}</h3>
              <div className="space-y-3">
                {tasks.filter(t => t.status === col.id).map(task => (
                  <div key={task.id} className="p-4 bg-white rounded-lg border-2 border-black text-sm font-bold text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
                    {task.title}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {columns.filter(c => c.id !== col.id).map(c => (
                        <button 
                          key={c.id} 
                          onClick={() => moveTask(task.id, c.id)}
                          className="text-xs px-2 py-1 bg-white border-2 border-black hover:bg-brand-orange hover:text-white rounded transition-colors"
                        >
                          To {c.title}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-t-2 border-black/20" />

      <div>
        <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black mb-4">Prioritization Scenario</h2>
        <div className="bg-white p-6 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 text-lg font-medium text-black">
          <p className="font-black uppercase text-brand-orange mb-2">At 10 AM:</p>
          <ul className="list-disc pl-5 space-y-2 marker:text-brand-orange">
            <li>Designer is waiting for copy.</li>
            <li>Video editor is waiting for footage.</li>
            <li>Client is waiting for 4 creatives.</li>
            <li>Ads campaign launches tomorrow.</li>
            <li>A new lead has requested a proposal.</li>
          </ul>
        </div>
        <p className="font-black uppercase tracking-wider text-black mb-2">What do you handle first, second, third and fourth? Require reasoning.</p>
        <textarea 
          rows={6}
          className="w-full p-4 rounded-xl border-2 border-black bg-white focus:ring-4 focus:ring-brand-orange outline-none transition-all text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-lg font-medium resize-none"
          onChange={(e) => setAnswer("sec4_prioritization", e.target.value)}
          defaultValue={state.answers["sec4_prioritization"] || ""}
        ></textarea>
      </div>

    </div>
  );
}
