import {
  ChevronLeftIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../components/Title";
import type { StudySession } from "../types/StudySession";

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
const STORAGE_KEY = "study-sessions";

function SessionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const id = searchParams.get("id") || "";
  const subject = searchParams.get("subject") || "Sessão de Estudo";
  const topic = searchParams.get("topic") || "";
  const duration = searchParams.get("duration") || "25";
  const priority = searchParams.get("priority") || "média";

  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [secondsLeft, setSecondsLeft] = useState<number>(FOCUS_SECONDS);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [cycles, setCycles] = useState<number>(() => {
    const saved: StudySession[] = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );
    const current = saved.find((item) => item.id === id);
    return current ? current.cycles : 0;
  });

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft !== 0) return;

    if (mode === "focus") {
      const nextCycles = cycles + 1;
      setCycles(nextCycles);

      const saved: StudySession[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );
      const updated = saved.map((item) =>
        item.id === id ? { ...item, cycles: nextCycles } : item
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

      setMode("break");
      setSecondsLeft(BREAK_SECONDS);
    } else {
      setMode("focus");
      setSecondsLeft(FOCUS_SECONDS);
    }
  }, [secondsLeft, mode, cycles, id]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  function handleReset() {
    setIsRunning(false);
    setSecondsLeft(mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS);
  }

  return (
    <div
      className={`min-h-screen w-screen p-6 transition-colors duration-300 ${
        mode === "focus" ? "bg-slate-600" : "bg-emerald-700"
      }`}
    >
      <div className="w-full max-w-[500px] mx-auto space-y-4">
        <div className="flex justify-center relative mb-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="absolute left-0 top-0 bottom-0 text-slate-100 flex items-center"
          >
            <ChevronLeftIcon />
          </button>
          <Title>Detalhes da Sessão</Title>
        </div>

        <div className="bg-slate-200 p-5 rounded-md shadow space-y-2">
          <h2 className="text-xl font-bold text-slate-700">{subject}</h2>
          <p className="text-slate-600">{topic}</p>
          <div className="flex gap-4 text-sm text-slate-600 pt-1">
            <span>Duração prevista: {duration} min</span>
            <span>Prioridade: {priority}</span>
          </div>
        </div>

        <div className="bg-slate-200 p-6 rounded-md shadow text-center space-y-4">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase text-white ${
              mode === "focus" ? "bg-slate-700" : "bg-emerald-600"
            }`}
          >
            {mode === "focus" ? "Modo Foco (25 min)" : "Modo Pausa (5 min)"}
          </span>

          <div className="text-6xl font-mono font-bold text-slate-800">
            {minutes}:{seconds}
          </div>

          <p className="text-sm font-medium text-slate-700">
            Ciclos concluídos nesta sessão: <strong>{cycles}</strong>
          </p>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsRunning((prev) => !prev)}
              className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2"
            >
              {isRunning ? (
                <PauseIcon className="w-4 h-4" />
              ) : (
                <PlayIcon className="w-4 h-4" />
              )}
              {isRunning ? "Pausar" : "Iniciar"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="bg-slate-500 hover:bg-slate-600 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2"
            >
              <RotateCcwIcon className="w-4 h-4" />
              Reiniciar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SessionPage;