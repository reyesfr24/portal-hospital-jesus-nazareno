import { motion } from "framer-motion";
import { Outlet, useLocation } from "react-router";
import { SidebarProvider, useSidebar } from "../context/SidebarContext";
import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import Backdrop from "./Backdrop";

function LayoutContent() {
  const { isExpanded } = useSidebar();
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen">
      <AppSidebar />
      <Backdrop />
      <div
        className={`min-w-0 transition-[margin] duration-300 ease-in-out ${isExpanded ? "lg:ml-[232px]" : "lg:ml-[72px]"}`}
      >
        <AppHeader />
        <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-10">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default function AppLayout() {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
}
