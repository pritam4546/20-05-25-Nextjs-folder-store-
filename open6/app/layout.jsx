import React from 'react';
import './globals.css';

export const metadata = {
  title: 'Open6',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <head />
      <body>
          
        {children}
      </body>
    </html>
  );
}
