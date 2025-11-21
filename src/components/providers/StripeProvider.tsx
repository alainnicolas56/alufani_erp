"use client";

import React from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe";
import { Toaster } from "react-hot-toast";

interface StripeProviderProps {
  children: React.ReactNode;
}

export function StripeProvider({ children }: StripeProviderProps) {
  return (
    <Elements stripe={stripePromise}>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#333",
            padding: "16px",
            borderRadius: "8px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
          },
          success: {
            style: {
              border: "1px solid #10b981",
              backgroundColor: "#f0fdf4",
            },
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
          error: {
            style: {
              border: "1px solid #ef4444",
              backgroundColor: "#fef2f2",
            },
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
          loading: {
            style: {
              border: "1px solid #f59e0b",
              backgroundColor: "#fffbeb",
            },
            iconTheme: {
              primary: "#f59e0b",
              secondary: "#fff",
            },
          },
        }}
      />
    </Elements>
  );
}

export default StripeProvider;
