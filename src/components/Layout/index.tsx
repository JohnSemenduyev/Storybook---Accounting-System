"use client";
import Sidebar from "./SideBar";
import type { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />
      <main className="lg:flex-1 overflow-y-auto p-10 mt-10">{children}</main>
    </div>
  );
};

export default Layout;
