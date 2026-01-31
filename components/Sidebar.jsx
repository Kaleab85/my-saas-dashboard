"use client";
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Wallet, 
  Settings, 
  Menu, 
  X, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", active: true },
    { icon: <BarChart3 size={20} />, label: "Analytics", active: false },
    { icon: <Wallet size={20} />, label: "Payments", active: false },
    { icon: <Settings size={20} />, label: "Settings", active: false },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="fixed top-4 right-4 z-50 p-2 bg-white rounded-md border border-slate-200 md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-full z-40 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0
      `}>
        <div className="flex flex-col h-full p-6">
          {/* Logo Area */}
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Nexus Analytics</span>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-2">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${
                  item.active 
                    ? 'bg-blue-50 text-blue-600 font-medium' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* User Section (Bottom) */}
          <div className="pt-6 border-t border-slate-100">
            <button className="flex items-center gap-3 w-full p-3 text-slate-500 hover:text-red-500 transition-colors">
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 md:hidden"
        />
      )}
    </>
  );
};

export default Sidebar;