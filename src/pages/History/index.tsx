import { TrashIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { showMessage } from "../../adapters/showMessage";
import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import { Heading } from "../../components/Heading";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { MainTemplate } from "../../templates/MainTemplate";
import { formatDate } from "../../utils/formatDate";
import { getTaskStatus } from "../../utils/getTaskStatus";
import { getTaskType } from "../../utils/getTaskType";

import style from "./style.module.css";

export function History() {
  const { taskState, dispatch } = useTaskContext();
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  useEffect(() => {
    document.title = "Histórico - Chronos Pomodoro";
  }, []);

  useEffect(() => {
    if (!confirmClearHistory) return;

    setConfirmClearHistory(false);
  }, [confirmClearHistory]);

  function handleDeleteAllHistory() {
    showMessage.dismissAll();

    showMessage.confirm("Tem certeza ?", (confirmation) => {
      if (confirmation) {
        dispatch({ type: "RESET_TASK" });
      }
    });
  }

  return (
    <MainTemplate>
      <Container>
        <Heading>
          <span>Histórico</span>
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
