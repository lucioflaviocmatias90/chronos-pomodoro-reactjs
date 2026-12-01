import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";

export function Tips() {
    const { taskState } = useTaskContext();
    const nextCycle = getNextCycle(taskState.currentCycle);
    const nextCycleType = getNextCycleType(nextCycle);

  const tipsForWhenActiveTask = {
    workTime: <span>Foque por {taskState.config.workTime} minutos</span>,
    shortBreakTime: (
      <span>Descanse por {taskState.config.shortBreakTime} minutos</span>
    ),
    longBreakTime: <span>Descanso longo</span>,
  };

  const tipsForWhenNoActiveTask: { [key: string]: React.ReactNode } = {
    workTime: (
      <span>Próximo ciclo é de {taskState.config.workTime} minutos</span>
    ),
    shortBreakTime: (
      <span>Próximo ciclo é de {taskState.config.shortBreakTime} minutos</span>
    ),
    longBreakTime: <span>Próximo descanso será longo</span>,
  };

  return (
    <>
      {taskState.activeTask && tipsForWhenActiveTask[taskState.activeTask.type]}
      {!taskState.activeTask && tipsForWhenNoActiveTask[nextCycleType]}
    </>
  );
}
