import type { TaskStateModel } from "../models/TaskStateModel";
import TimerWorker from "./timerWorker.js?worker";

export class TimerWorkerManager {
  private static instance: TimerWorkerManager | null = null;
  private worker: Worker | null = null;
  private messageHandler: ((event: MessageEvent) => void) | null = null;

  private constructor() {
  }

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = new TimerWorker();
      this.worker.onmessage = this.messageHandler;
    }

    return this.worker;
  }

  public static getInstance(): TimerWorkerManager {
    if (!TimerWorkerManager.instance) {
      TimerWorkerManager.instance = new TimerWorkerManager();
    }

    return TimerWorkerManager.instance;
  }

  public postMessage(message: TaskStateModel): void {
    this.getWorker().postMessage(message);
  }

  public onmessage(callback: (event: MessageEvent) => void) {
    this.messageHandler = callback;
    this.getWorker().onmessage = callback;
  }

  public terminate(): void {
    this.worker?.terminate();
    this.worker = null;
  }
}
