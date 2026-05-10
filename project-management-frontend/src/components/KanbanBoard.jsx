import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { SDLC_PHASES, PRIORITY_COLORS } from "../utils/constants";

export default function KanbanBoard({ tasks, onMoveTask, onEdit, onHistory }) {
  const onDragEnd = (result) => {
    const { destination, draggableId } = result;
    if (!destination) return;

    // If dropped in a new column, trigger the API update
    if (destination.droppableId !== result.source.droppableId) {
      onMoveTask(draggableId, destination.droppableId);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {SDLC_PHASES.map((phase) => (
          <Droppable key={phase} droppableId={phase}>
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="bg-slate-900/50 border border-slate-800 rounded-xl min-w-[300px] flex flex-col max-h-[70vh]"
              >
                <div className="p-4 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900 rounded-t-xl z-10">
                  <h2 className="font-semibold text-slate-200">{phase}</h2>
                  <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded-md">
                    {tasks.filter((t) => t.status === phase).length}
                  </span>
                </div>

                <div className="p-3 space-y-3 overflow-y-auto flex-1">
                  {tasks
                    .filter((task) => task.status === phase)
                    .map((task, index) => (
                      <Draggable key={task._id} draggableId={task._id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`bg-slate-800 border border-slate-700 p-4 rounded-lg shadow-lg hover:border-brand-500/50 transition-all ${
                              snapshot.isDragging ? "ring-2 ring-brand-500 border-transparent rotate-2" : ""
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${PRIORITY_COLORS[task.priority]}`}>
                                {task.priority}
                              </span>
                            </div>
                            <h3 className="text-white font-medium text-sm leading-tight mb-2">{task.title}</h3>
                            
                            <div className="flex justify-between items-center mt-4">
                              <p className="text-[11px] text-slate-500 font-medium">
                                👤 {task.assignedUser?.name || "Unassigned"}
                              </p>
                              <div className="flex gap-2">
                                <button onClick={() => onHistory(task)} className="text-slate-500 hover:text-brand-400 text-xs">🕒</button>
                                <button onClick={() => onEdit(task)} className="text-slate-500 hover:text-white text-xs">✎</button>
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}