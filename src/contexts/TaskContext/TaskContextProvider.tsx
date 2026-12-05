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
    console.log("Worker onmessage - countDownSeconds:", countDownSeconds);

    if (countDownSeconds <= 0) {
      console.log("Worker COMPLETED - countDownSeconds:", countDownSeconds);
      dispatch({ type: "COMPLETE_TASK" });
      worker.terminate();
    } else {
      dispatch({
        type: "COUNT_DOWN",
        payload: { secondsRemaining: countDownSeconds },
      });
    }

    console.log("TaskContextProvider - worker.onmessage", event.data);
  });

  useEffect(() => {
    console.log("TaskContextProvider - useEffect", reducedTaskState);

    if (!reducedTaskState.activeTask) {
      worker.terminate();
      return;
    }

    worker.postMessage({ ...reducedTaskState });
  }, [worker, reducedTaskState]);

  return (
    <TaskContext.Provider value={{ taskState: reducedTaskState, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
