import { RouterLink } from "../RouterLink";
import style from "./style.module.css";

export function Footer() {
  return (
    <footer className={style.footer}>
      <RouterLink href="/about-pomodoro">Entenda como funciona a técnica Pomodoro</RouterLink>
      <RouterLink href="/">Chronos Pomodoro &copy; {new Date().getFullYear()} Feito com ❤️</RouterLink>
    </footer>
  );
}
