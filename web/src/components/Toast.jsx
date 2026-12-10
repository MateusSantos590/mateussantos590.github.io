import { useEffect, useRef, useState } from 'react';
import { Tick02Icon } from '@hugeicons/core-free-icons';
import Icon from './Icon';
import { TOAST_EVENT } from '../hooks/actions';

export default function Toast() {
  const [message, setMessage] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef(0);

  useEffect(() => {
    const onToast = event => {
      setMessage(event.detail);
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2200);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className="toast" role="status" aria-live="polite" data-show={show ? '' : undefined}>
      {message ? <Icon icon={Tick02Icon} size={14} /> : null}
      {message}
    </div>
  );
}
