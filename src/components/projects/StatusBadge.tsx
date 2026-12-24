import clsx from 'clsx';
import type { ProjectStatus } from '../../constants/data';
import { useLang } from '../../i18n/context';

const statusStyle: Record<ProjectStatus, string> = {
  completed: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  'in-progress': 'text-accent bg-accent-soft border-accent/25',
  'early-stage': 'text-amber-700 dark:text-amber-400 bg-amber-500/10 border-amber-500/25',
};

const StatusBadge = ({ status }: { status: ProjectStatus }) => {
  const { ui } = useLang();
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium whitespace-nowrap',
        statusStyle[status]
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden />
      {ui.projects.status[status]}
    </span>
  );
};

export default StatusBadge;
