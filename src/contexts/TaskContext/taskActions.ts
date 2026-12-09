import type { TaskModel } from "../../models/TaskModel";
import type { TaskStateModel } from "../../models/TaskStateModel";

export const TaskActionTypes = {
  START_TASK: "START_TASK",
  INTERRUPT_TASK: "INTERRUPT_TASK",
  RESET_TASK: "RESET_TASK",
  COUNT_DOWN: "COUNT_DOWN",
  COMPLETE_TASK: "COMPLETE_TASK",
  CHANGE_SETTINGS: "CHANGE_SETTINGS",
} as const;

export type TaskActionTypes =
  (typeof TaskActionTypes)[keyof typeof TaskActionTypes];

export type TaskActionModel =
  | {
      type: "START_TASK";
      payload: TaskModel;
    }
  | {
      type: "INTERRUPT_TASK";
    }
  | {
      type: "RESET_TASK";
    }
  | {
      type: "COUNT_DOWN";
      payload: { secondsRemaining: number };
    }
  | {
      type: "COMPLETE_TASK";
    }
  | {
      type: "CHANGE_SETTINGS";
      payload: TaskStateModel['config']
    };
