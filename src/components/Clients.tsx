export default function Clients({ clients }: any) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Clienți</h3>
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700 text-left">
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Nume</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Telefon</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-600 transition">
                <td className="py-2 px-4 border-t">{c.id}</td>
                <td className="py-2 px-4 border-t">{c.name}</td>
                <td className="py-2 px-4 border-t">{c.email}</td>
                <td className="py-2 px-4 border-t">{c.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  