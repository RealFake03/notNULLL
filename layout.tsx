import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "My Profile",
    description: "Personal profile page",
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

