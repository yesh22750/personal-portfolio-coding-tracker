import { createContext } from "react";
import toast, { Toaster } from "react-hot-toast";

export const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  return (
    <NotificationContext.Provider
      value={{
        success: (message) => toast.success(message, { duration: 3000 }),
        error: (message) => toast.error(message, { duration: 4000 }),
        info: (message) => toast(message, { duration: 3000 }),
      }}
    >
      {children}

      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={10}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#fffdf8",
            color: "#34483d",
            border: "1px solid #e8e4d8",
            borderRadius: "14px",
            padding: "14px 18px",
            fontSize: "14px",
            fontWeight: 600,
            boxShadow: "0 12px 35px rgba(40, 60, 45, 0.10)",
          },
          success: {
            iconTheme: {
              primary: "#16866A",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#dc5757",
              secondary: "#ffffff",
            },
          },
        }}
      />
    </NotificationContext.Provider>
  );
}
