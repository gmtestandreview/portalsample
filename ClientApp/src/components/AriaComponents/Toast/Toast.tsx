'use client';
import {
  UNSTABLE_ToastRegion as ToastRegion,
  UNSTABLE_Toast as Toast,
  UNSTABLE_ToastContent as ToastContent,
  type ToastProps,
  Text,
} from 'react-aria-components/Toast';
import { Button } from '../Button/Button';
import { X } from '../NmiIcon';
import './Toast.css';
import { queue, type MyToastContent } from './ToastQueue';

export const MyToastRegion = () => {
  return (
    <ToastRegion queue={queue}>
      {({ toast }) => (
        <MyToast toast={toast} style={{ viewTransitionName: toast.key }}>
          <ToastContent>
            <Text slot='title'>{toast.content.title}</Text>
            {toast.content.description && (
              <Text slot='description'>{toast.content.description}</Text>
            )}
          </ToastContent>
          <Button slot='close' aria-label='Close' variant='quiet'>
            <X size={16} />
          </Button>
        </MyToast>
      )}
    </ToastRegion>
  );
};

export const MyToast = (props: Readonly<ToastProps<MyToastContent>>) => {
  return <Toast {...props} />;
};
