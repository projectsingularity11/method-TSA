"use client";
import { CheckCircle2 } from "lucide-react";
import { useProgress } from "../lib/progress";

export function LessonStatus({ id }: { id: string }) {
  const status = useProgress((state) => state.data.lessons[id]);
  return status?.completed ? (
    <span className="status attained">
      <CheckCircle2 size={14} /> <span>Completed</span>
    </span>
  ) : status ? (
    <span className="status">Started</span>
  ) : null;
}
export function LabStatus({ id }: { id: string }) {
  const status = useProgress((state) => state.data.labs[id]);
  return status ? (
    <span className="status attained">
      <CheckCircle2 size={14} /> <span>Completed</span>
    </span>
  ) : null;
}
