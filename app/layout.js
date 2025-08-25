// app/layout.js
import "./globals.css";
import Navbar from "./components/Nevbar";
import Footer from './components/Footer';

export const metadata = {
  title: "Taskify",
  description: "No 1 task management app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="layout-container">
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}