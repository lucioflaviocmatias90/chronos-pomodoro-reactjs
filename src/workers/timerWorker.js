let isRunning = false;

self.onmessage = function(event) {
  console.log('timerWorker.js received message:', event.data);

  if (isRunning) return;

  isRunning = true;

  const { activeTask, secondsRemaining } = event.data;
  const endDate = activeTask.startedDate + secondsRemaining * 1000;

  const now = Date.now();
  let countDownSeconds = Math.ceil((endDate - now) / 1000);

  function tick() {
    self.postMessage(countDownSeconds);

    const now = Date.now();
    countDownSeconds = Math.floor((endDate - now) / 1000);

    console.log('Timer worker tick:', countDownSeconds);

    setTimeout(tick, 1000);
  }

  tick();
};