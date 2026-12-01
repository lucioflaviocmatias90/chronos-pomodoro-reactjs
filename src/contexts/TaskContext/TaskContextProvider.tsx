import { useEffect, useState } from "react";
import type { TaskStateModel } from "../../models/TaskStateModel";
import { initialTaskState } from "./initialTaskState";
import { TaskContext } from "./TaskContext";

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [taskState, setTaskState] = useState<TaskStateModel>(initialTaskState);

  useEffect(() => {
    console.log('TaskContextProvider - useEffect', taskState)
  }, [taskState])

  return (
    <TaskContext.Provider value={{ taskState, setTaskState }}>
      {children}
    </TaskContext.Provider>
  );
}
