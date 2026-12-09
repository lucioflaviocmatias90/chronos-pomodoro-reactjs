import { SaveIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import { showMessage } from "../../adapters/showMessage";
import { Container } from "../../components/Container";
import { DefaultButton } from "../../components/DefaultButton";
import { DefaultInput } from "../../components/DefaultInput";
import { Heading } from "../../components/Heading";
import { useTaskContext } from "../../contexts/TaskContext/useTaskContext";
import { MainTemplate } from "../../templates/MainTemplate";

export function Settings() {
  const { taskState, dispatch } = useTaskContext();

  const workTimeInputRef = useRef<HTMLInputElement>(null);
  const shortBreakTimeInputRef = useRef<HTMLInputElement>(null);
  const longBreakTimeInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = "Configurações - Chronos Pomodoro";
  }, []);

  function handleSaveSettings(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formErrors = [];

    showMessage.dismissAll();

    const workTime = Number(workTimeInputRef.current?.value);
    const shortBreakTime = Number(shortBreakTimeInputRef.current?.value);
    const longBreakTime = Number(longBreakTimeInputRef.current?.value);

    if (isNaN(workTime)) {
      formErrors.push("Por favor use apenas números em Foco");
    }
    if (isNaN(shortBreakTime)) {
      formErrors.push("Por favor use apenas números em Descanso Curto");
    }
    if (isNaN(longBreakTime)) {
      formErrors.push("Por favor use apenas números em Descanso Longo");
    }
    if (workTime < 1 || workTime > 99) {
      formErrors.push("O valor de Foco deve ser entre 1 e 99");
    }
    if (shortBreakTime < 1 || shortBreakTime > 30) {
      formErrors.push("O valor de Descanso Curto deve ser entre 1 e 30");
    }
    if (longBreakTime < 1 || longBreakTime > 60) {
      formErrors.push("O valor de Descanso Longo de ser entre 1 e 60");
    }

    if (formErrors.length > 0) {
      formErrors.forEach((errorMessage) => {
        showMessage.error(errorMessage);
      });
      return;
    }

    dispatch({
      type: "CHANGE_SETTINGS",
      payload: {
        workTime,
        shortBreakTime,
        longBreakTime,
      },
    });

    showMessage.success("Configurações salva com sucesso!");
  }

  return (
    <MainTemplate>
      <Container>
        <Heading>Configurações</Heading>
      </Container>

      <Container>
        <p style={{ textAlign: "center" }}>
          Modifique as configurações para tempo de foco, descanso curto e
          descanso longo
        </p>
      </Container>

      <Container>
        <form onSubmit={handleSaveSettings} className="form">
          <div className="formRow">
            <DefaultInput
              id="workTime"
              labelText="Foco"
              ref={workTimeInputRef}
              defaultValue={taskState.config.workTime}
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="shortBreakTime"
              labelText="Descanso Curto"
              ref={shortBreakTimeInputRef}
              defaultValue={taskState.config.shortBreakTime}
            />
          </div>
          <div className="formRow">
            <DefaultInput
              id="longBreakTime"
              labelText="Descanso Longo"
              ref={longBreakTimeInputRef}
              defaultValue={taskState.config.longBreakTime}
            />
          </div>
          <div className="formRow">
            <DefaultButton
              icon={<SaveIcon />}
              aria-label="Salvar configurações"
              title="Salvar configurações"
            />
          </div>
        </form>
      </Container>
    </MainTemplate>
  );
}
