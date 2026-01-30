import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
    title: "Users Page",
    description: "Users page",
};

export default function RootLayout({children,}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            {children}
        </>
    );
}
