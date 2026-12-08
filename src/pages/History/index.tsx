import { TrashIcon } from "lucide-react";
import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import { Heading } from "../../components/Heading";
import { MainTemplate } from "../../templates/MainTemplate";

import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import type { TaskModel } from "../../models/TaskModel";
import { formatDate } from "../../utils/formatDate";
import style from "./style.module.css";

export function History() {
  const { taskState, dispatch } = useTaskContext();

  function getTaskStatus(task: TaskModel, activeTask: TaskModel | null) {
    if (task.completedDate) return "Completa";

    if (task.interruptedDate) return "Interrompida";

    if (task.id === activeTask?.id) return "Em progresso";

    return "Abandonada";
  }

  function getTaskType(task: (typeof taskState.tasks)[number]) {
    if (task.type === "workTime") return "Trabalho";

    if (task.type === "shortBreakTime") return "Descanso Curto";

    return "Descanso Longo";
  }

  function handleDeleteAllHistory() {
    if (!confirm("Tem certeza?")) return;

    dispatch({ type: "RESET_TASK" });
  }

  return (
    <MainTemplate>
      <Container>
        <Heading>
          <span>History</span>
          {taskState.tasks.length > 0 && (
            <span className={style.buttonContainer}>
              <DefaultButton
                icon={<TrashIcon />}
                color="red"
                aria-label="Apagar todo o histórico"
                title="Apagar todo o histórico"
                onClick={handleDeleteAllHistory}
              />
            </span>
          )}
        </Heading>
      </Container>

      <Container>
        <div className={style.responsiveTable}>
          <table>
            <thead>
              <tr>
                <th>Tarefa</th>
                <th>Duração</th>
                <th>Data</th>
                <th>Status</th>
                <th>Tipo</th>
              </tr>
            </thead>
            <tbody>
              {taskState.tasks.map((task) => (
                <tr key={task.id}>
                  <td>{task.name}</td>
                  <td>{task.duration} min</td>
                  <td>{formatDate(task.startedDate)}</td>
                  <td>{getTaskStatus(task, taskState.activeTask)}</td>
                  <td>{getTaskType(task)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </MainTemplate>
  );
}
