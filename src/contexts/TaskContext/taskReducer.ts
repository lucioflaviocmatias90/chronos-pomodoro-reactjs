import type { TaskStateModel } from "../../models/TaskStateModel";
import { formatSecondsToMinutes } from "../../utils/formatSecondsToMinutes";
import { getNextCycle } from "../../utils/getNextCycle";
import { initialTaskState } from "./initialTaskState";
import { TaskActionTypes, type TaskActionModel } from "./taskActions";

export function taskReducer(
  taskState: TaskStateModel,
  action: TaskActionModel,
): TaskStateModel {
  switch (action.type) {
    case TaskActionTypes.START_TASK:
      const newTask = action.payload;
      const secondsRemaining = newTask.duration * 60;
      const nextCycle = getNextCycle(taskState.currentCycle);

      return {
        ...taskState,
        config: { ...taskState.config },
        activeTask: newTask,
        currentCycle: nextCycle,
        secondsRemaining,
        formattedSecondsRemaining: formatSecondsToMinutes(secondsRemaining),
        tasks: [...taskState.tasks, newTask],
      };

    case TaskActionTypes.INTERRUPT_TASK:
      return {
        ...taskState,
        activeTask: null,
        secondsRemaining: 0,
        formattedSecondsRemaining: "00:00",
        tasks: taskState.tasks.map((task) => {
          if (task.id === taskState.activeTask?.id) {
            return {
              ...task,
              interruptedDate: Date.now(),
            };
          }
          return task;
        }),
      };

    case TaskActionTypes.RESET_TASK:
      return { ...initialTaskState };

    case TaskActionTypes.COUNT_DOWN:
      const { secondsRemaining: newSecondsRemaining } = action.payload;
      return {
        ...taskState,
        secondsRemaining: newSecondsRemaining,
        formattedSecondsRemaining: formatSecondsToMinutes(newSecondsRemaining),
      };

    case TaskActionTypes.COMPLETE_TASK:
      return {
        ...taskState,
        activeTask: null,
        secondsRemaining: 0,
        formattedSecondsRemaining: "00:00",
        tasks: taskState.tasks.map((task) => {
          if (task.id === taskState.activeTask?.id) {
            return {
              ...task,
              completedDate: Date.now(),
            };
          }
          return task;
        }),
      };

    case TaskActionTypes.CHANGE_SETTINGS:
      return {
        ...taskState,
        config: { ...action.payload },
      };

    default:
      return taskState;
  }
}
