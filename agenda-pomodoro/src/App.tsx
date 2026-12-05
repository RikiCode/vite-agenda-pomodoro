import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import AddSession from "./components/AddSession";
import Sessions from "./components/Sessions";
import Title from "./components/Title";
import type { Priority, StudySession } from "./types/StudySession";

const STORAGE_KEY = "study-sessions";

function App() {
  const [sessions, setSessions] = useState<StudySession[]>(() => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    document.title = "Agenda de Estudos com Pomodoro";
  }, []);

  function onSessionClick(sessionId: string) {
    const newSessions = sessions.map((session) =>
      session.id === sessionId
        ? { ...session, isCompleted: !session.isCompleted }
        : session
    );
    setSessions(newSessions);
  }

  function onDeleteSessionClick(sessionId: string) {
    const newSessions = sessions.filter((session) => session.id !== sessionId);
    setSessions(newSessions);
  }

  function onAddSessionSubmit(
    subject: string,
    topic: string,
    duration: number,
    priority: Priority
  ) {
    const newSession: StudySession = {
      id: uuidv4(),
      subject,
      topic,
      duration,
      priority,
      isCompleted: false,
      cycles: 0,
    };
    setSessions([...sessions, newSession]);
  }

  return (
    <div className="w-screen min-h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-full max-w-[500px] space-y-4">
        <Title>Agenda de Estudos</Title>
        <AddSession onAddSessionSubmit={onAddSessionSubmit} />
        <Sessions
          sessions={sessions}
          onSessionClick={onSessionClick}
          onDeleteSessionClick={onDeleteSessionClick}
        />
      </div>
    </div>
  );
}

export default App;