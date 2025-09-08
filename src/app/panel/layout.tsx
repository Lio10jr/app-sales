'use client';

import SideBar from "@/components/side-bar";

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-gray-100">
      <SideBar/>
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <main className="ml-64 flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
