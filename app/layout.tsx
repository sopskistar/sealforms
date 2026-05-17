import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "./_components/toast-provider";

export const metadata: Metadata = {
  title: "SealForms",
  description: "Collect feedback, protect sensitive submissions, and share the best ideas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
