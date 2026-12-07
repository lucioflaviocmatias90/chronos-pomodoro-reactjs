import { TimerIcon } from 'lucide-react';
import { RouterLink } from '../RouterLink';
import style from './style.module.css';

export function Logo() {
  return (
    <div className={style.logo}>
      <RouterLink href="#" className={style.logoLink}>
        <TimerIcon />
        <span>Chronos</span>
      </RouterLink>
    </div>
  );
}