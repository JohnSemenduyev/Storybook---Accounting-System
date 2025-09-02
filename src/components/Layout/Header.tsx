// components/layout/Header.tsx

import { MdMenu } from "react-icons/md";

const Header = ({ onToggleSidebar }: { onToggleSidebar: () => void }) => {
  return (
    <header className="hiddenbg-white border-b shadow-sm px-4 py-3 flex justify-between items-center">
      {/* Left: Logo + Sidebar Toggle */}
      <div className="flex items-center gap-4">
        {/* Mobile Sidebar Toggle */}
        <button
          className="sm:hidden text-[#004175] focus:outline-none"
          onClick={onToggleSidebar}
        >
          <MdMenu className="w-6 h-6" />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/Logo.jpg"
            width={36}
            height={36}
            alt="Logo"
            className="rounded-full object-cover"
          />
          <span className="hidden sm:block font-semibold text-[#004175] text-lg">
            Maximal Security
          </span>
        </div>
      </div>

      {/* Right: User Info */}
    </header>
  );
};

export default Header;
