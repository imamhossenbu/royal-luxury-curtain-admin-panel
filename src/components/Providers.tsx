"use client";

import { Toaster } from "react-hot-toast";
import { AnimatePresence } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#FFFDF1",
            color: "#000000",
            border: "1px solid #FFCE99",
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: 500,
          },
          success: {
            iconTheme: {
              primary: "#FF9644",
              secondary: "#FFFDF1",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#FFFDF1",
            },
          },
        }}
      />
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </>
  );
}
