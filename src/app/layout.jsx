import "./globals.css";

export const metadata = {
  title: "Домашняя страница",
  description: "Простой NextJS проект",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
