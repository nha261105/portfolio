import { useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import clsx from 'clsx';

interface Props {
  open: boolean;
  onClose: () => void;
  label?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
  dialogRef?: RefObject<HTMLDialogElement | null>;
}

/** Native <dialog>: focus trap, Esc, inert page and focus return come from the browser. */
const Dialog = ({ open, onClose, label, labelledBy, className, children, dialogRef }: Props) => {
  const own = useRef<HTMLDialogElement>(null);
  const ref = dialogRef ?? own;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      // Start on the content, not on the first button, so the arrow and space keys scroll at once.
      el.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && el.open) el.close();
  }, [open, ref]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault(); // the owner of `open` decides, so state and URL stay in step
        onClose();
      }}
      onClose={() => open && onClose()}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={clsx('dlg text-fg bg-surface border border-line shadow-2xl p-0', className)}
    >
      {children}
    </dialog>
  );
};

export default Dialog;
