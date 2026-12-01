import { useEffect, useReducer } from "react";
import { initialTaskState } from "./initialTaskState";
import { TaskContext } from "./TaskContext";
import { taskReducer } from "./taskReducer";

type TaskContextProviderProps = {
  children: React.ReactNode;
};

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [reducedTaskState, dispatch] = useReducer(
    taskReducer,
    initialTaskState,
  );

  useEffect(() => {
    console.log("TaskContextProvider - useEffect", reducedTaskState);
  }, [reducedTaskState]);

  return (
    <TaskContext.Provider
      value={{ taskState: reducedTaskState, dispatch }}
    >
      {children}
    </TaskContext.Provider>
  );
}
