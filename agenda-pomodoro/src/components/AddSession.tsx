import { useState } from "react";
import type { Priority } from "../types/StudySession";
import Input from "./Input";

interface AddSessionProps {
  onAddSessionSubmit: (
    subject: string,
    topic: string,
    duration: number,
    priority: Priority
  ) => void;
}

function AddSession({ onAddSessionSubmit }: AddSessionProps) {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("25");
  const [priority, setPriority] = useState<Priority>("média");
  const [error, setError] = useState("");

  function handleSubmit() {
    const parsedDuration = Number(duration);

    if (!subject.trim() || !topic.trim()) {
      setError("Preencha a matéria e o assunto da sessão de estudo.");
      return;
    }

    if (
      Number.isNaN(parsedDuration) ||
      parsedDuration < 10 ||
      parsedDuration > 240
    ) {
      setError("A duração prevista deve estar entre 10 e 240 minutos.");
      return;
    }

    setError("");
    onAddSessionSubmit(subject.trim(), topic.trim(), parsedDuration, priority);
    setSubject("");
    setTopic("");
    setDuration("25");
    setPriority("média");
  }

  return (
    <div className="space-y-3 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        type="text"
        placeholder="Matéria (ex: Engenharia de Software)"
        value={subject}
        onChange={(event) => setSubject(event.target.value)}
      />

      <Input
        type="text"
        placeholder="Assunto (ex: React Hooks e Arquitetura)"
        value={topic}
        onChange={(event) => setTopic(event.target.value)}
      />

      <div className="flex gap-2">
        <Input
          type="number"
          placeholder="Duração (10 a 240 min)"
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
        />

        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value as Priority)}
          className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md bg-white text-slate-800 w-full"
        >
          <option value="alta">Prioridade: Alta</option>
          <option value="média">Prioridade: Média</option>
          <option value="baixa">Prioridade: Baixa</option>
        </select>
      </div>

      {error && (
        <p className="text-sm text-red-700 font-medium bg-red-100 px-3 py-2 rounded-md">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        className="bg-slate-600 hover:bg-slate-700 transition-colors text-white px-4 py-2 rounded-md font-medium"
      >
        Cadastrar Sessão
      </button>
    </div>
  );
}

export default AddSession;