import { inter } from "./ui/fonts";
import "./ui/global.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <title>NextJs Dashboard</title>
      <body className={`${inter.className}`}>{children}</body>
    </html>
  );
}
