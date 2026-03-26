import './globals.css';

export const metadata = {
  title: 'Mushee Blackout Kit Demo',
  description: 'Premium multi-surface demo for Mushee Blackout Kit',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
