import { CheckIcon, ChevronRightIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { StudySession } from "../types/StudySession";
import Button from "./Button";

interface SessionsProps {
  sessions: StudySession[];
  onSessionClick: (sessionId: string) => void;
  onDeleteSessionClick: (sessionId: string) => void;
}

function Sessions({
  sessions,
  onSessionClick,
  onDeleteSessionClick,
}: SessionsProps) {
  const navigate = useNavigate();

  function onSeeDetailsClick(session: StudySession) {
    const query = new URLSearchParams();
    query.set("id", session.id);
    query.set("subject", session.subject);
    query.set("topic", session.topic);
    query.set("duration", String(session.duration));
    query.set("priority", session.priority);
    navigate(`/sessao?${query.toString()}`);
  }

  return (
    <ul className="space-y-3 p-6 bg-slate-200 rounded-md shadow">
      {sessions.length === 0 && (
        <p className="text-center text-slate-600 text-sm">
          Nenhuma sessão de estudo cadastrada.
        </p>
      )}

      {sessions.map((session) => (
        <li key={session.id} className="flex gap-2 items-stretch">
          <button
            type="button"
            onClick={() => onSessionClick(session.id)}
            className={`bg-slate-500 text-left w-full flex flex-col justify-center text-white p-3 rounded-md transition-colors ${
              session.isCompleted ? "line-through opacity-75" : ""
            }`}
          >
            <div className="flex items-center gap-2 font-semibold">
              {session.isCompleted && (
                <CheckIcon className="w-4 h-4 shrink-0" />
              )}
              <span>{session.subject}</span>
            </div>
            <span className="text-xs text-slate-200">
              {session.topic} • {session.duration} min • Prioridade{" "}
              {session.priority} • Ciclos: {session.cycles}
            </span>
          </button>

          <Button
            type="button"
            onClick={() => onSeeDetailsClick(session)}
            title="Detalhes e Pomodoro"
          >
            <ChevronRightIcon />
          </Button>

          <Button
            type="button"
            onClick={() => onDeleteSessionClick(session.id)}
            title="Excluir sessão"
          >
            <TrashIcon />
          </Button>
        </li>
      ))}
    </ul>
  );
}

export default Sessions;