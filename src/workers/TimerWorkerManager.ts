export class TimerWorkerManager {
  private static instance: TimerWorkerManager | null = null;
  private worker: Worker;

  private constructor() {
    this.worker = new Worker(new URL("./timerWorker.js", import.meta.url));
  }

  public static getInstance(): TimerWorkerManager {
    if (!TimerWorkerManager.instance) {
      TimerWorkerManager.instance = new TimerWorkerManager();
    }

    return TimerWorkerManager.instance;
  }

  public postMessage(message: any): void {
    this.worker.postMessage(message);
  }

  public onMessage(callback: (event: MessageEvent) => void): void {
    this.worker.onmessage = callback;
  }

  public terminate(): void {
    this.worker.terminate();
    TimerWorkerManager.instance = null;
  }
}
