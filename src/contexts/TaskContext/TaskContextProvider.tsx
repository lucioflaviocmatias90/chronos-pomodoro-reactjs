import { useEffect, useReducer } from "react";
import { TimerWorkerManager } from "../../workers/TimerWorkerManager";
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

  const worker = TimerWorkerManager.getInstance();

  worker.onmessage((event: MessageEvent) => {
    const countDownSeconds = event.data;

    if (countDownSeconds <= 0) {
      console.log("Worker COMPLETED - countDownSeconds:", countDownSeconds);
      worker.terminate();
    }

    console.log("TaskContextProvider - worker.onmessage", event.data);
  });

  useEffect(() => {
    console.log("TaskContextProvider - useEffect", reducedTaskState);

    if (!reducedTaskState.activeTask) {
      worker.terminate();
    }

    console.log("TaskContextProvider - useEffect - postMessage", reducedTaskState);
    worker.postMessage({ ...reducedTaskState });
  }, [worker, reducedTaskState]);

  return (
    <TaskContext.Provider value={{ taskState: reducedTaskState, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
