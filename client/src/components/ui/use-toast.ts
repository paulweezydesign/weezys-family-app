// Adapted from shadcn-ui toast component
import { useState, useEffect, createContext, useContext } from "react";

type ToastProps = {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
  duration?: number;
};

type ToastContextType = {
  toast: (props: ToastProps) => void;
  dismiss: (id: string) => void;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const createToastContext = (): ToastContextType => {
  const [toasts, setToasts] = useState<Record<string, ToastProps & { id: string }>>({});
  
  const toast = (props: ToastProps) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prevToasts) => ({
      ...prevToasts,
      [id]: { ...props, id },
    }));
    
    if (props.duration !== Infinity) {
      setTimeout(() => {
        dismiss(id);
      }, props.duration || 5000);
    }
    
    return id;
  };
  
  const dismiss = (id: string) => {
    setToasts((prevToasts) => {
      const newToasts = { ...prevToasts };
      delete newToasts[id];
      return newToasts;
    });
  };
  
  return { toast, dismiss };
};