function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Dashboard — Taller Los Andes</h1>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { num: 8, label: "Órdenes activas" },
          { num: 3, label: "Listas hoy" },
          { num: 24, label: "Vehículos registrados" },
          { num: 12, label: "Repuestos en stock" },
        ].map((c) => (
          <div key={c.label} className="bg-gray-100 rounded-lg p-4 text-center">
            <div className="text-3xl font-semibold text-green-600">{c.num}</div>
            <div className="text-sm text-gray-500 mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-lg p-4">
        <h2 className="text-sm font-semibold mb-3">Órdenes recientes</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b">
              <th className="pb-2">Placa</th>
              <th className="pb-2">Vehículo</th>
              <th className="pb-2">Técnico</th>
              <th className="pb-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b"><td className="py-2">ABC-123</td><td>Toyota Corolla 2019</td><td>Carlos R.</td><td><span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">En reparación</span></td></tr>
            <tr className="border-b"><td className="py-2">XYZ-456</td><td>Chevrolet Spark 2021</td><td>Andrés M.</td><td><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">En diagnóstico</span></td></tr>
            <tr><td className="py-2">DEF-789</td><td>Renault Logan 2018</td><td>Luis P.</td><td><span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">Listo</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;