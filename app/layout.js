import "./globals.css";

export const metadata = {
  title: "CloudWise | Cloud Cost Advisor",
  description: "Compare cloud service models, costs, and scaling strategies.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
