import { PlayCircleIcon, StopCircleIcon } from "lucide-react";
import { useRef } from "react";
import { showMessage } from "../../adapters/showMessage";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import type { TaskModel } from "../../models/TaskModel";
import { getNextCycle } from "../../utils/getNextCycle";
import { getNextCycleType } from "../../utils/getNextCycleType";
import { Cycles } from "../Cycles";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import { Tips } from "../Tips";

export function MainForm() {
  const { taskState, dispatch } = useTaskContext();
  const taskNameInput = useRef<HTMLInputElement>(null);
  const lastTaskName = taskState.tasks[taskState.tasks.length - 1]?.name || "";

  const nextCycle = getNextCycle(taskState.currentCycle);
  const nextCycleType = getNextCycleType(nextCycle);

  const handleCreateNewTask = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    showMessage.dismissAll();

    if (!taskNameInput.current) return;

    const taskName = taskNameInput.current.value.trim();

    if (taskName === "") {
      showMessage.warn("Por favor, insira um nome para a tarefa antes de iniciar.");
      return;
    }

    const newTask: TaskModel = {
      id: Date.now().toString(),
      name: taskName,
      startedDate: Date.now(),
      completedDate: null,
      interruptedDate: null,
      duration: taskState.config[nextCycleType],
      type: nextCycleType,
    };

    dispatch({
      type: "START_TASK",
      payload: newTask,
    });

    showMessage.success("Tarefa iniciada com sucesso!");
  };

  function handleInterruptTask() {
    showMessage.dismissAll();
    showMessage.error("Tarefa interrompida.");

    dispatch({ type: "INTERRUPT_TASK" });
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
          defaultValue={lastTaskName}
        />
      </div>

      <div className="formRow">
        <Tips />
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
