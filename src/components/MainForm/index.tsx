import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import { useRef } from "react";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import type { TaskModel } from "../../models/TaskModel";
import { formatSecondsToMinutes } from "../../utils/formatSecondsToMinutes";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { Cycles } from "../Cycles";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";

export function MainForm() {
  const { taskState, setTaskState } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);
  const nextCycle = getNextCycle(taskState.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  const handleCreateNewTask = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!taskNameInput.current) return;

    const taskName = taskNameInput.current.value.trim();

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startedDate: Date.now(),
      completedDate: null,
      interruptedDate: null,
      duration: taskState.config[nextCycleType],
      type: nextCycleType,
    };

    const secondsRemaining = newTask.duration * 60;

    setTaskState((prevState) => {
      return {
        ...prevState,
        config: { ...prevState.config },
        activeTask: newTask,
        currentCycle: nextCycle,
        secondsRemaining,
        formattedSecondsRemaining: formatSecondsToMinutes(secondsRemaining),
        tasks: [...prevState.tasks, newTask],
      };
    });
  };

  function handleInterruptTask() {
    setTaskState((prevState) => {
      return {
        ...prevState,
        activeTask: null,
        secondsRemaining: 0,
        formattedSecondsRemaining: '00:00',
        tasks: prevState.tasks.map((task) => {
          if (task.id === prevState.activeTask?.id) {
            return {
              ...task,
              interruptedDate: Date.now(),
            };
          }
          return task;
        }),
      };
    });
  }

  return (
    <form className="form" action="" onSubmit={handleCreateNewTask}>
      <div className="formRow">
        <DefaultInput
          id="meuInput"
          type="text"
          labelText="Tarefa"
          placeholder="Digite sua tarefa"
          ref={taskNameInput}
          disabled={taskState.activeTask !== null}
        />
      </div>

      {taskState.currentCycle !== 0 && (
        <div className="formRow">
          <Cycles />
        </div>
      )}

      <div className="formRow">
        {!taskState.activeTask && (
          <DefaultButton
            aria-label={"Iniciar nova tarefa"}
            title={"Iniciar nova tarefa"}
            type="submit"
            icon={<PlayCircleIcon />}
            color={"green"}
            key="startTaskButton"
          />
        )} 
        
        {taskState.activeTask && (
          <DefaultButton
            aria-label={"Interromper tarefa atual"}
            title={"Interromper tarefa atual"}
            type="button"
            icon={<StopCircleIcon />}
            color={"red"}
            onClick={handleInterruptTask}
            key="interruptTaskButton"
          />
        )}
      </div>
    </form>
  );
}
