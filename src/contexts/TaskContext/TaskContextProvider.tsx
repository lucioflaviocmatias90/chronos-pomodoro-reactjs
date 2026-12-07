import { useEffect, useReducer, useRef } from "react";
import { loadBeep } from "../../utils/loadBeep";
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
  const playBeepRef = useRef<ReturnType<typeof loadBeep> | null>(null);

  const worker = TimerWorkerManager.getInstance();

  worker.onmessage((event: MessageEvent) => {
    const countDownSeconds = event.data;

    if (countDownSeconds <= 0) {
      if (playBeepRef.current) {
        console.log("TaskContextProvider - playBeepRef.current() - playing beep sound");
        playBeepRef.current();
      }
      dispatch({ type: "COMPLETE_TASK" });
      worker.terminate();
    } else {
      dispatch({
        type: "COUNT_DOWN",
        payload: { secondsRemaining: countDownSeconds },
      });
    }
  });

  useEffect(() => {
    console.log("TaskContextProvider - useEffect", reducedTaskState);

    if (!reducedTaskState.activeTask) {
      worker.terminate();
      return;
    }

    document.title = `${reducedTaskState.formattedSecondsRemaining} - Chronos Pomodoro`;

    worker.postMessage({ ...reducedTaskState });
  }, [worker, reducedTaskState]);

  useEffect(() => {
    if (reducedTaskState.activeTask && playBeepRef.current === null) {
      playBeepRef.current = loadBeep();
    } else {
      playBeepRef.current = null;
    }
  }, [reducedTaskState.activeTask]);

  return (
    <TaskContext.Provider value={{ taskState: reducedTaskState, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
