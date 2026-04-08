import { useEffect } from 'react'
import Button from '../ui/Button';
import { getColorTypeBackground } from '../../utils/colorType';

type NotificationProps = {
  message: string,
  type?: 'success' | 'error' | 'info',
  onClose: () => void,
  delay?: number,
}

function Notification({ message, type, onClose, delay }: NotificationProps) {
  useEffect(() => {
    if (delay !== undefined) {
      const timer = setTimeout(() => {
        onClose();
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay, onClose]);

  return (
    <div className={`fixed top-4 right-4 py-2 px-4 rounded-md shadow-md w-1/4 ${getColorTypeBackground(type || 'info')}`}>
      <Button title="Close" className="absolute right-0 top-0 text-sm" onClick={onClose} variant="text" disabled={false} type="button" loading={false}>X</Button>
      <p className="italic">{message}</p>
    </div>
  )
}

export default Notification