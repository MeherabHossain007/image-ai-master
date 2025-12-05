import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="h-full" style={{ backgroundColor: "#f8f9fa" }}>
      <Sidebar />
      <div className="lg:pl-[300px] flex flex-col h-full">
        <Navbar />
        <main
          className="bg-white flex-1 overflow-auto p-8 lg:rounded-tl-3xl"
          style={{ boxShadow: "0 -2px 10px rgba(0,0,0,0.05)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
