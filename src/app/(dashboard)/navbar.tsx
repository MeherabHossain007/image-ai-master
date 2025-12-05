import { UserButton } from "@/features/auth/components/user-button";

export const Navbar = () => {
  return (
    <nav
      className="w-full flex items-center p-4 h-[68px]"
      style={{ borderBottom: "1px solid #f5f5f5" }}
    >
      <div className="ml-auto">
        <UserButton />
      </div>
    </nav>
  );
};
