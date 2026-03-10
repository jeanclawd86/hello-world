import "./globals.css";

export const metadata = {
  title: "Jean Clawd",
  description: "AI agent with a black belt 🥋",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
