import { Outlet } from "react-router-dom";
import { Sidebar } from "./sidebar";
import { MorphingBlob } from "./backgrounds";

export default function AppShell({setIsAuth}) {
  return (
    <div className="min-h-screen bg-background">
      <MorphingBlob />
      <Sidebar setIsAuth = {setIsAuth} />

      <main className="ml-18 lg:ml-60 min-h-screen p-4">
        <Outlet />
      </main>
    </div>
  );
}