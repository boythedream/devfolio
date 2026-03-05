import './globals.css';

export const metadata = {
  title: 'DevFolio — Build Your Dev Portfolio',
  description: 'Create a stunning developer portfolio in minutes. No account needed.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise mesh-bg min-h-screen">
        {children}
      </body>
    </html>
  );
}
