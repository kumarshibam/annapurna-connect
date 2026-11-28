import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalModals from "@/components/Modals";

export const metadata = {
  title: "Annapurna Connect | India's Food Rescue & Disaster Relief",
  description:
    "India's transparent 100% Pure Veg surplus food redistribution and natural disaster relief coordination platform with NGO Darpan verification and instant 80G tax receipts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col text-slate-900 antialiased">
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <GlobalModals />
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}