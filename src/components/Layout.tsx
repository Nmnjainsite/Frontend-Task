import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { useTheme } from "../contexts/ThemeContext";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-gray-50"}`}>
      <Sidebar />

      <div className="lg:ml-64 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 p-6">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
