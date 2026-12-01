import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Mission LLB | First Semester", description: "Your Calicut University 3-Year LL.B. first-semester study companion." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
