import { useState } from "react";
import { useAssessment } from "@/context/AssessmentContext";
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from "lucide-react";

// Sortable Item Component
function SortableItem({ id }: { id: string }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`flex items-center gap-3 p-4 bg-white dark:bg-brand-blue-800 border ${isDragging ? 'border-brand-orange shadow-lg' : 'border-gray-200 dark:border-brand-blue-700'} rounded-lg cursor-grab active:cursor-grabbing mb-2`}
    >
      <GripVertical className="text-gray-400" />
      <span className="font-medium">{id}</span>
    </div>
  );
}

export default function Section2() {
  const { setAnswer, state } = useAssessment();
  const [funnel, setFunnel] = useState([
    "Sales Call",
    "Awareness",
    "Purchase",
    "Lead",
    "Retargeting",
    "Website Visit",
    "WhatsApp Enquiry"
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setFunnel((items) => {
        const oldIndex = items.indexOf(active.id as string);
        const newIndex = items.indexOf(over.id as string);
        const newFunnel = arrayMove(items, oldIndex, newIndex);
        setAnswer("sec2_funnel", newFunnel);
        return newFunnel;
      });
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Scenario 1 */}
      <div>
        <div className="bg-brand-blue/5 p-6 rounded-xl border border-brand-blue/10 mb-6">
          <h3 className="font-bold text-sm text-brand-orange mb-2">SITUATION</h3>
          <p className="text-gray-800 dark:text-gray-200">
            A Jaipur café has: 10,000 followers, average 300 likes per post, very low weekday footfall, no Meta Ads, no proper offer, no landing page.
          </p>
        </div>
        <h2 className="text-xl font-bold mb-4">What would your first 5 actions be? (Rank them in order)</h2>
        <textarea 
          rows={4}
          placeholder="1. Action one...&#10;2. Action two..."
          className="w-full p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-blue-900/40 focus:ring-2 focus:ring-brand-orange outline-none"
          onChange={(e) => setAnswer("sec2_q1", e.target.value)}
          defaultValue={state.answers["sec2_q1"] || ""}
        ></textarea>
      </div>

      <hr className="border-gray-200 dark:border-brand-blue-800" />

      {/* Funnel Exercise */}
      <div>
        <div className="bg-brand-orange/5 p-6 rounded-xl border border-brand-orange/20 mb-6">
          <h3 className="font-bold text-sm text-brand-orange mb-2">YOUR TASK</h3>
          <p className="text-gray-800 dark:text-gray-200">
            Arrange these stages into the most logical sales and marketing funnel. Drag and drop to reorder.
          </p>
        </div>
        
        <div className="max-w-md mx-auto">
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext 
              items={funnel}
              strategy={verticalListSortingStrategy}
            >
              {funnel.map(id => (
                <SortableItem key={id} id={id} />
              ))}
            </SortableContext>
          </DndContext>
        </div>
      </div>

      <hr className="border-gray-200 dark:border-brand-blue-800" />

      {/* Analytics */}
      <div>
        <h2 className="text-xl font-bold mb-4">Analytics Thinking</h2>
        <p className="mb-4">A Meta campaign shows: ₹20,000 spent, 200 leads, ₹100 CPL, 20 qualified leads, 4 sales.</p>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">1. Is ₹100 CPL automatically good?</label>
            <input type="text" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-blue-900/40" onChange={(e) => setAnswer("sec2_q2_1", e.target.value)} defaultValue={state.answers["sec2_q2_1"] || ""} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">2. What other metrics would you investigate?</label>
            <input type="text" className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-brand-blue-900/40" onChange={(e) => setAnswer("sec2_q2_2", e.target.value)} defaultValue={state.answers["sec2_q2_2"] || ""} />
          </div>
        </div>
      </div>

    </div>
  );
}
