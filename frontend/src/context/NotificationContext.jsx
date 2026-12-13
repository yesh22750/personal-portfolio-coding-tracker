import { createContext } from "react";
import toast from "react-hot-toast";
export const NotificationContext = createContext(null);
export function NotificationProvider({ children }) {
  return (
    <NotificationContext.Provider
      value={{ success: toast.success, error: toast.error, info: toast }}
    >
      {children}
    </NotificationContext.Provider>
  );
}
