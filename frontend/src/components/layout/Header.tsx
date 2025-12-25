// src/components/layout/Header.tsx
"use client";

import { BookOpen, Menu, Plus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Header({
  setIsSidebarOpen,
  isSidebarOpen
}: {
  setIsSidebarOpen: (value: boolean) => void;
  isSidebarOpen: boolean;
}) {
  const router = useRouter();

  const openSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* <button
              onClick={openSidebar}
              className={`cursor-pointer w-10 h-10 p-1 md:hidden block`}
            >
              {isSidebarOpen ? <X/> : <Menu/> }
            </button> */}
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Knowledge Hub
              </h1>
              <p className="text-sm text-gray-500 hidden lg:block">
                Your personal productivity space
              </p>
            </div>
          </div>
          <div className="flex gap-3 ">
            <button
              onClick={() => router.push("/tasks/add-task")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">New Task</span>
            </button>
            <button
              onClick={() => router.push("/notes/create")}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-all shadow-sm"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">New Note</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
