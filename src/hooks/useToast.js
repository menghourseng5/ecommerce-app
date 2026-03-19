import { useCallback } from "react";

export const showToast = (message, type = "success", duration = 3000) => {
  const event = new CustomEvent("toast", {
    detail: { message, type, duration },
  });
  window.dispatchEvent(event);
};

export const useToast = () => {
  const show = useCallback((message, type = "success", duration = 3000) => {
    showToast(message, type, duration);
  }, []);

  return { show };
};
