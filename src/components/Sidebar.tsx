import { HomeIcon, UserGroupIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import clsx from "clsx";

export default function Sidebar() {
  const [active, setActive] = useState("clients");

  const items = [
    { name: "Dashboard", icon: HomeIcon },
    { name: "Clients", icon: UserGroupIcon },
    { name: "Settings", icon: Cog6ToothIcon },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-md h-screen p-4 flex flex-col">
      <h1 className="text-2xl font-bold text-blue-600 mb-8">Contahub</h1>
      <nav className="flex flex-col space-y-2">
        {items.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActive(name.toLowerCase())}
            className={clsx(
              "flex items-center space-x-3 px-4 py-2 rounded-lg transition",
              active === name.toLowerCase()
                ? "bg-blue-600 text-white"
                : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            )}
          >
            <Icon className="h-5 w-5" />
            <span>{name}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
