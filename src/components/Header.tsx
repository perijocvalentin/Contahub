import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Header({ user, onLogout }: any) {
  return (
    <header className="flex justify-between items-center bg-white dark:bg-gray-800 shadow-md px-6 py-4 rounded-lg mb-6">
      <h2 className="text-xl font-semibold">📊 Dashboard</h2>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-700 dark:text-gray-300">{user?.email}</span>
        <button
          onClick={onLogout}
          className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
