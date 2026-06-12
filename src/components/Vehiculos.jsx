import { useState } from "react";

const initialVehiculos = [
  { placa: "ABC-123", marca: "Toyota", modelo: "Corolla", año: 2019, propietario: "Juliana Pérez", km: 42300 },
  { placa: "XYZ-456", marca: "Chevrolet", modelo: "Spark", año: 2021, propietario: "Marcos Reyes", km: 18500 },
  { placa: "DEF-789", marca: "Renault", modelo: "Logan", año: 2018, propietario: "Clara Moreno", km: 67800 },
  { placa: "GHI-321", marca: "Mazda", modelo: "3", año: 2020, propietario: "Tomás Díaz", km: 31200 },
];

function Vehiculos() {
  const [vehiculos, setVehiculos] = useState(initialVehiculos);
  const [busqueda, setBusqueda] = useState("");
  const [form, setForm] = useState({ placa: "", marca: "", modelo: "", año: "", propietario: "", km: "" });
  const [mostrarForm, setMostrarForm] = useState(false);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);

  const filtrados = vehiculos.filter((v) =>
    `${v.placa} ${v.propietario} ${v.marca} ${v.modelo}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  function agregar() {
    if (!form.placa || !form.propietario) return;
    setVehiculos([...vehiculos, { ...form, año: Number(form.año), km: Number(form.km) }]);
    setForm({ placa: "", marca: "", modelo: "", año: "", propietario: "", km: "" });
    setMostrarForm(false);
  }

  function eliminar(placa) {
    setVehiculos(vehiculos.filter((v) => v.placa !== placa));
    setConfirmarEliminar(null);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Vehículos registrados</h1>

      <div className="flex gap-3 mb-4">
        <input
          className="border rounded-lg px-3 py-2 text-sm flex-1"
          placeholder="Buscar por placa, propietario o modelo..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <button
          className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
          onClick={() => setMostrarForm(!mostrarForm)}
        >
          + Registrar vehículo
        </button>
      </div>

      {mostrarForm && (
        <div className="bg-white border rounded-lg p-4 mb-4 grid grid-cols-2 gap-3">
          {[["placa","Placa"],["propietario","Propietario"],["marca","Marca"],["modelo","Modelo"],["año","Año"],["km","Kilometraje"]].map(([key, label]) => (
            <div key={key}>
              <label className="text-xs text-gray-500">{label}</label>
              <input
                className="border rounded px-2 py-1 text-sm w-full mt-1"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}
          <div className="col-span-2 flex justify-end gap-2 mt-2">
            <button className="border rounded-lg px-4 py-2 text-sm" onClick={() => setMostrarForm(false)}>Cancelar</button>
            <button className="bg-green-600 text-white rounded-lg px-4 py-2 text-sm" onClick={agregar}>Registrar</button>
          </div>
        </div>
      )}

      {confirmarEliminar && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center justify-between">
          <span className="text-sm text-red-700">¿Eliminar el vehículo <b>{confirmarEliminar}</b>? Esta acción no se puede deshacer.</span>
          <div className="flex gap-2">
            <button className="border rounded-lg px-3 py-1.5 text-sm" onClick={() => setConfirmarEliminar(null)}>Cancelar</button>
            <button className="bg-red-600 text-white rounded-lg px-3 py-1.5 text-sm" onClick={() => eliminar(confirmarEliminar)}>Eliminar</button>
          </div>
        </div>
      )}

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 border-b">
              {["Placa","Marca / Modelo","Año","Propietario","Km",""].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtrados.map((v) => (
              <tr key={v.placa} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold">{v.placa}</td>
                <td className="px-4 py-3">{v.marca} {v.modelo}</td>
                <td className="px-4 py-3">{v.año}</td>
                <td className="px-4 py-3">{v.propietario}</td>
                <td className="px-4 py-3">{v.km.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setConfirmarEliminar(v.placa)}
                    className="text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-2 py-1 rounded-lg"
                  >
                    🗑 Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Vehiculos;