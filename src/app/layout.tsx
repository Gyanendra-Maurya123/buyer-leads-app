import React from 'react';
import '../styles/global.css';
export const metadata = { title: 'Buyer Leads' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <h1>Buyer Lead Intake (Demo)</h1>
            <span className="small">— minimal demo</span>
          </div>
          <nav>
            <a href="/buyers">Leads</a>
            <a href="/buyers/new">Create</a>
          </nav>
        </header>
        <main className="container">
          <div className="card">{children}</div>
        </main>
      </body>
    </html>
  );
}
