import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { MdInput, MdLogin, MdLogout, MdMenu, MdSmartButton } from "react-icons/md";
import { usePathname } from "next/navigation";
import { FaTable } from "react-icons/fa";

const links = [
  {
    label: "Button",
    href: "/button",
    icon: <MdSmartButton />,
  },
  {
    label: "Input",
    href: "/input",
    icon: <MdInput />,
  },
  {
    label: "Table",
    href: "/table",
    icon: <FaTable />,
  },
  {
    label: "Login",
    href: "/login",
    icon: <MdLogin />,
  },
];

const Sidebar = () => {
  // same as Next.js usePathname()
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const onClose = () => setIsOpen(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        className="sm:hidden fixed top-2 left-4 z-50 bg-white p-2 rounded shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        <MdMenu size={18} />
      </button>

      {/* Mobile Overlay */}
      <div
        className={twMerge(
          "fixed inset-0 bg-black bg-opacity-50 z-40 sm:hidden transition-opacity",
          isOpen ? "block" : "hidden"
        )}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={twMerge(
          "fixed sm:static top-0 left-0 w-64 h-full bg-[#004175] text-white p-5 z-50 space-y-4 transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "sm:translate-x-0 sm:block"
        )}
      >
        <h1 className="text-2xl font-bold mb-6 block text-white">
          Accounting Portal
        </h1>

        <nav className="space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                className={twMerge(
                  "flex items-center gap-3 px-4 py-2 rounded transition hover:bg-[#00325d]",
                  isActive ? "bg-[#00325d] font-semibold" : ""
                )}
                onClick={onClose} // Close sidebar on mobile link click
              >
                {link.icon}
                <span className="text-sm">{link.label}</span>
              </a>
            );
          })}
          <a
            href="/login"
            className="flex items-center gap-3 px-4 py-2 rounded transition hover:bg-[#00325d]"
            onClick={() => {
              localStorage.removeItem("token");
              onClose();
            }}
          >
            <MdLogout size={18} />
            <span className="text-sm">Logout</span>
          </a>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
