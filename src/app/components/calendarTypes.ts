export type KanbanStatus = "todo" | "in-progress" | "done" | "paused";
export type AppView = "linear" | "kanban" | "crm";
export type ViewMode = "week" | "twoWeeks" | "month" | "quarter" | "year";

export interface Assignee {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  color: string;
  category: string;
  description: string;
  tags: string[];
  status: KanbanStatus;
  assignees?: Assignee[];
  clientId?: string;
}

export interface CrmContact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  notes?: string;
  createdAt: string;
  tags?: string[];
}

export interface TouchTask {
  id: string;
  contactId: string;
  title: string;
  date: string;
  status: KanbanStatus;
  notes?: string;
  completedAt?: string;
}

export const TASK_COLORS = [
  "#3B82F6","#10B981","#F97316","#8B5CF6","#EC4899",
  "#06B6D4","#EF4444","#F59E0B","#84CC16","#6366F1",
];

export const ASSIGNEE_COLORS = [
  "#3B82F6","#10B981","#F97316","#8B5CF6",
  "#EC4899","#06B6D4","#EF4444","#F59E0B",
  "#84CC16","#6366F1","#14B8A6","#F43F5E",
];

export const KANBAN_COLUMNS: {
  id: KanbanStatus; label: string; color: string; bg: string; lightBg: string;
}[] = [
  { id: "todo", label: "К выполнению", color: "#64748B", bg: "#F1F5F9", lightBg: "#F8FAFC" },
  { id: "in-progress", label: "В процессе", color: "#3B82F6", bg: "#DBEAFE", lightBg: "#EFF6FF" },
  { id: "done", label: "Завершено", color: "#10B981", bg: "#D1FAE5", lightBg: "#ECFDF5" },
  { id: "paused", label: "На паузе", color: "#F97316", bg: "#FED7AA", lightBg: "#FFF7ED" },
];

export const VIEW_DAYS: Record<ViewMode, number> = {
  week: 7, twoWeeks: 14, month: 30, quarter: 90, year: 365,
};

export const DEFAULT_DAY_WIDTHS: Record<ViewMode, number> = {
  week: 82, twoWeeks: 58, month: 40, quarter: 22, year: 4,
};

export const DAY_WIDTHS = DEFAULT_DAY_WIDTHS;

export const RU_MONTHS = [
  "Январь","Февраль","Март","Апрель","Май","Июнь",
  "Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь",
];
export const RU_MONTHS_SHORT = [
  "янв","фев","мар","апр","май","июн",
  "июл","авг","сен","окт","ноя","дек",
];
export const RU_DAYS_SHORT = ["Вс","Пн","Вт","Ср","Чт","Пт","Сб"];
export const RU_DAYS_FULL = [
  "Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота",
];

export const TOUCH_SCHEDULE_DAYS = [1,3,7,14,30,60,90,180,270,365,450,540,630,720];
