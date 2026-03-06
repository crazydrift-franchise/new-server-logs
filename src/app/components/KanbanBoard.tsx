import { useState } from "react";
import { Edit2, Trash2, Plus, Calendar } from "lucide-react";
import { differenceInDays, parseISO } from "date-fns";
import { Task, KanbanStatus, KANBAN_COLUMNS, RU_MONTHS_SHORT } from "./calendarTypes";

function formatShortDate(dateStr: string): string {
  const d = parseISO(dateStr);
  return `${d.getDate()} ${RU_MONTHS_SHORT[d.getMonth()]}`;
}

function pluralizeDays(n: number): string {
  if (n === 1) return "1 день";
  if (n >= 2 && n <= 4) return `${n} дня`;
  return `${n} дней`;
}

interface KanbanBoardProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onUpdateStatus: (taskId: string, status: KanbanStatus) => void;
  onAdd: (status: KanbanStatus) => void;
}

export function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
  onUpdateStatus,
  onAdd,
}: KanbanBoardProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<KanbanStatus | null>(null);

  const getColTasks = (status: KanbanStatus) => tasks.filter((t) => t.status === status);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    e.dataTransfer.setData("taskId", taskId);
    e.dataTransfer.effectAllowed = "move";
    setDraggedTaskId(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, status: KanbanStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragOverColumn !== status) setDragOverColumn(status);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, status: KanbanStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) onUpdateStatus(taskId, status);
    setDraggedTaskId(null);
    setDragOverColumn(null);
  };

  return (
    <div className="flex-1 overflow-auto px-5 py-5">
      <div
        className="flex gap-4"
        style={{ minWidth: "960px", minHeight: "calc(100vh - 170px)" }}
      >
        {KANBAN_COLUMNS.map((col) => {
          const colTasks = getColTasks(col.id);
          const isDragOver = dragOverColumn === col.id;

          return (
            <div
              key={col.id}
              className="flex-1 flex flex-col rounded-2xl overflow-hidden"
              style={{ minWidth: "220px" }}
            >
              {/* Column Header */}
              <div
                className="flex items-center justify-between px-4 py-3 flex-shrink-0"
                style={{ backgroundColor: col.bg }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: col.color }}
                  />
                  <span className="text-sm" style={{ fontWeight: 600, color: col.color }}>
                    {col.label}
                  </span>
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: col.color + "28", color: col.color, fontWeight: 700 }}
                  >
                    {colTasks.length}
                  </span>
                </div>
                <button
                  onClick={() => onAdd(col.id)}
                  className="w-6 h-6 rounded-lg flex items-center justify-center transition-opacity hover:opacity-70"
                  style={{ backgroundColor: col.color + "28", color: col.color }}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Drop Zone */}
              <div
                className="flex-1 flex flex-col gap-2.5 p-3 transition-all"
                style={{
                  backgroundColor: isDragOver ? col.lightBg : "#F8FAFC",
                  border: isDragOver ? `2px dashed ${col.color}80` : "2px solid transparent",
                  borderTop: "none",
                  borderRadius: "0 0 16px 16px",
                  minHeight: "120px",
                }}
                onDragOver={(e) => handleDragOver(e, col.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, col.id)}
              >
                {colTasks.length === 0 && (
                  <div className="flex-1 flex items-center justify-center py-8">
                    <p className="text-xs text-gray-400 text-center">
                      {isDragOver ? "Отпустите здесь" : "Перетащите задачу сюда"}
                    </p>
                  </div>
                )}

                {colTasks.map((task) => {
                  const duration =
                    differenceInDays(parseISO(task.endDate), parseISO(task.startDate)) + 1;
                  const isDragging = draggedTaskId === task.id;

                  return (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, task.id)}
                      onDragEnd={handleDragEnd}
                      className={`bg-white rounded-xl border border-gray-100 group transition-all select-none ${
                        isDragging
                          ? "opacity-30 scale-95 shadow-none"
                          : "shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-grab active:cursor-grabbing"
                      }`}
                      style={{ borderLeft: `4px solid ${task.color}` }}
                    >
                      <div className="p-3">
                        {/* Title + Actions */}
                        <div className="flex items-start justify-between gap-1.5 mb-1">
                          <p
                            className="text-sm text-gray-800 flex-1 leading-snug"
                            style={{ fontWeight: 500 }}
                          >
                            {task.title}
                          </p>
                          <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onEdit(task);
                              }}
                              className="w-5 h-5 rounded flex items-center justify-center text-gray-300 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                              <Edit2 className="w-2.5 h-2.5" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onDelete(task.id);
                              }}
                              className="w-5 h-5 rounded flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>

                        {/* Category */}
                        {task.category && (
                          <p className="text-gray-400 mb-1.5" style={{ fontSize: "11px" }}>
                            {task.category}
                          </p>
                        )}

                        {/* Tags */}
                        {task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {task.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="px-1.5 py-0.5 rounded"
                                style={{
                                  backgroundColor: task.color + "18",
                                  color: task.color,
                                  fontSize: "10px",
                                  fontWeight: 500,
                                }}
                              >
                                #{tag}
                              </span>
                            ))}
                            {task.tags.length > 4 && (
                              <span className="text-gray-400" style={{ fontSize: "10px" }}>
                                +{task.tags.length - 4}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Date + Duration */}
                        <div className="flex items-center gap-1.5 text-gray-400 mt-1">
                          <Calendar className="w-3 h-3 flex-shrink-0" />
                          <span style={{ fontSize: "11px" }}>
                            {formatShortDate(task.startDate)} → {formatShortDate(task.endDate)}
                          </span>
                          <span className="text-gray-200">·</span>
                          <span style={{ fontSize: "11px" }}>{pluralizeDays(duration)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
