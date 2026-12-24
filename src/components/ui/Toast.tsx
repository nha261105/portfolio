import { FiCheck } from 'react-icons/fi';
import { useStore } from '../../lib/store';
import { toastStore } from '../../lib/toast';

const Toast = () => {
  const toast = useStore(toastStore);
  return (
    <div role="status" className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 pointer-events-none">
      {toast && (
        <p key={toast.id} className="rise inline-flex items-center gap-2 rounded-xl bg-fg text-bg px-4 py-2.5 text-sm font-medium shadow-xl">
          <FiCheck aria-hidden /> {toast.text}
        </p>
      )}
    </div>
  );
};

export default Toast;
