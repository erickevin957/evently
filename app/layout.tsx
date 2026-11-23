import type { Metadata, Viewport } from "next";
import "./globals.css";
import NewUser from "@/components/invite-flow/NewVisit";

export const metadata: Metadata = {
  title: "Secure Invitation Verification | Evently Suits",
  description:
    "View your secure invitation after session check and email verification.",
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <NewUser />
        {children}
      </body>
    </html>
  );
}
