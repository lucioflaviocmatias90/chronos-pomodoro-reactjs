import type { TaskModel } from "../../models/TaskModel";

export const TaskActionTypes = {
  START_TASK: "START_TASK",
  INTERRUPT_TASK: "INTERRUPT_TASK",
  RESET_TASK: "RESET_TASK",
  COUNT_DOWN: "COUNT_DOWN",
  COMPLETE_TASK: "COMPLETE_TASK",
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
      payload: TaskModel;
    }
  | {
      type: "COUNT_DOWN";
      payload: { secondsRemaining: number };
    }
  | {
      type: "COMPLETE_TASK";
    };
