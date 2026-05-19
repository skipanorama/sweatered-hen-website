import "./globals.css";

export const metadata = {
  title: "The Sweatered Hen — A neighbourhood brunch on 17th Ave SW",
  description:
    "Chef Andrea Harling's heritage recipes — comfort, warmth and deliciousness. Brunch, dinner brunch, and a monthly high tea on 17th Avenue in Calgary, Alberta.",
  icons: { icon: "/logo.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
