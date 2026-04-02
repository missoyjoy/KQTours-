import TopBar from "../components/navbar/TopBar";
import MainNavbar from "../components/navbar/MainNavbar";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">

      {/* Top Section */}
      <TopBar />
      <MainNavbar />

      {/* Main Page Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Floating Chat */}
      <ChatWidget />

      {/* Footer */}
      <Footer />

    </div>
  );
}


