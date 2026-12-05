export type Priority = "alta" | "média" | "baixa";

export interface StudySession {
  id: string;
  subject: string;
  topic: string;
  duration: number;
  priority: Priority;
  isCompleted: boolean;
  cycles: number;
}