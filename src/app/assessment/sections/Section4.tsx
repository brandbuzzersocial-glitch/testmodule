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
      <div className="bg-brand-blue/5 p-6 rounded-xl border border-brand-blue/10">
        <h3 className="font-bold text-sm text-brand-orange mb-2">CLIENT: Hotel Mahadev Villa</h3>
        <p className="text-gray-800 dark:text-gray-200">
          Monthly deliverables: 12 Reels, 8 Static Posts, 4 Carousels, Meta Ads, Google Business Profile, Monthly Report, Website Updates.
          Campaign deadline: 15 days.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Interactive Task Board</h2>
        <p className="mb-6 text-gray-600">Move tasks to the appropriate columns to create a project plan. (Click a task to move it)</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {columns.map(col => (
            <div key={col.id} className="bg-gray-50 dark:bg-brand-blue-900/40 p-4 rounded-xl border border-gray-200 dark:border-brand-blue-800 min-h-[300px]">
              <h3 className="font-bold text-sm mb-4 text-brand-blue dark:text-brand-orange">{col.title}</h3>
              <div className="space-y-2">
                {tasks.filter(t => t.status === col.id).map(task => (
                  <div key={task.id} className="p-3 bg-white dark:bg-brand-blue-800 rounded shadow-sm border border-gray-100 dark:border-brand-blue-700 text-sm font-medium">
                    {task.title}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {columns.filter(c => c.id !== col.id).map(c => (
                        <button 
                          key={c.id} 
                          onClick={() => moveTask(task.id, c.id)}
                          className="text-xs px-2 py-1 bg-gray-100 hover:bg-brand-orange hover:text-white rounded transition-colors"
                        >
                          Move to {c.title}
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

      <hr className="border-gray-200 dark:border-brand-blue-800" />

      <div>
        <h2 className="text-xl font-bold mb-4">Prioritization Scenario</h2>
        <div className="bg-brand-orange/5 p-4 rounded-lg mb-4 text-sm">
          <p>At 10 AM:</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>Designer is waiting for copy.</li>
            <li>Video editor is waiting for footage.</li>
            <li>Client is waiting for 4 creatives.</li>
            <li>Ads campaign launches tomorrow.</li>
            <li>A new lead has requested a proposal.</li>
          </ul>
        </div>
        <p className="font-bold mb-2">What do you handle first, second, third and fourth? Require reasoning.</p>
        <textarea 
          rows={6}
          className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-blue-900/40 focus:ring-2 focus:ring-brand-orange outline-none"
          onChange={(e) => setAnswer("sec4_prioritization", e.target.value)}
          defaultValue={state.answers["sec4_prioritization"] || ""}
        ></textarea>
      </div>

    </div>
  );
}
