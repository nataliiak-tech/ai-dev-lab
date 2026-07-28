import type { Metadata } from "next";
import "../src/styles.css";

export const metadata: Metadata = {
  title: "FindYourWay — Explore destinations",
  description:
    "A calm, intuitive travel advisor for discovering and saving exceptional destinations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
