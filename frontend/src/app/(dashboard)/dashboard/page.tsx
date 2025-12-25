// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import NoteCard from '@/components/notes/NoteCard';
import TaskCard from '@/components/tasks/TaskCard';
import TaskList from '@/components/tasks/TaskList';


export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'tasks' | 'notes'>('tasks');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen}/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 overflow-hidden">
        <div className="flex gap-6">
          <Sidebar />

          <main className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search tasks, notes, or tags..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Filter</span>
                </button>
              </div>
            </div>
            <div>
               <TaskList/>
            </div>
            
          </main>
        </div>
      </div>
    </div>
  );
}