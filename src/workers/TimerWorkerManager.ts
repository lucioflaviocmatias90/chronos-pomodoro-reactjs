import type { TaskStateModel } from "../models/TaskStateModel";

let instance: TimerWorkerManager | null = null;

export class TimerWorkerManager {
  // private static instance: TimerWorkerManager | null = null;
  private worker: Worker;

  private constructor() {
    this.worker = new Worker(new URL("./timerWorker.js", import.meta.url));
  }

  public static getInstance(): TimerWorkerManager {
    // if (!TimerWorkerManager.instance) {
    if (!instance) {
      // TimerWorkerManager.instance = new TimerWorkerManager();
      instance = new TimerWorkerManager();
    }

    // return TimerWorkerManager.instance;
    return instance;
  }

  public postMessage(message: TaskStateModel): void {
    this.worker.postMessage(message);
  }

  public onmessage(callback: (event: MessageEvent) => void) {
    this.worker.onmessage = callback;
  }

  public terminate(): void {
    this.worker.terminate();
    // TimerWorkerManager.instance = null;
    instance = null;
  }
}
