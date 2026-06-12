import { useState } from "react";

const initialRepuestos = [
  { id: 1, nombre: "Pastillas freno delanteras", tipo: "nuevo", proveedor: "AutoPartes SA", costo: 85000 },
  { id: 2, nombre: "Disco delantero izquierdo", tipo: "usado", proveedor: "Descarte Ltda.", costo: 40000 },
  { id: 3, nombre: "Filtro de aceite", tipo: "nuevo", proveedor: "Lubrimax", costo: 22000 },
  { id: 4, nombre: "Sensor O2 universal", tipo: "usado", proveedor: "Repuestos Norte", costo: 55000 },
  { id: 5, nombre: "Correa de distribución", tipo: "nuevo", proveedor: "AutoPartes SA", costo: 120000 },
];

function Inventario() {
  const [repuestos, setRepuestos] = useState(initialRepuestos);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [form, setForm] = useState({ nombre: "", tipo: "nuevo", proveedor: "", costo: "" });

  function agregar() {
    if (!form.nombre) return;
    setRepuestos([...repuestos, { ...form, id: Date.now(), costo: Number(form.costo) }]);
    setForm({ nombre: "", tipo: "nuevo", proveedor: "", costo: "" });
    setMostrarForm(false);
  }

  function eliminar(id) {
    setRepuestos(repuestos.filter((r) => r.id !== id));
    setConfirmarEliminar(null);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Inventario de repuestos</h1>

      <div className="flex justify-end mb-4">
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm" onClick={() => setMostrarForm(!mostrarForm)}>
          + Agregar repuesto
        </button>
      </div>

      {mostrarForm && (
        <div className="bg-white border rounded-lg p-4 mb-4 grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Nombre del repuesto</label>
            <input className="border rounded px-2 py-1 text-sm w-full mt-1" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-gray-500">Tipo</label>
            <select className="border rounded px-2 py-1 text-sm w-full mt-1" value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
              <option value="nuevo">Nuevo</option>
              <option value="usado">Usado</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-500">Proveedor</label>
            <input className="border rounded px-2 py-1 text-sm w-full mt-1" value={form.proveedor} onChange={(e) => setForm({ ...form, proveedor: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-gray-500">Costo</label>
            <input className="border rounded px-2 py-1 text-sm w-full mt-1" type="number" value={form.costo} onChange={(e) => setForm({ ...form, costo: e.target.value })} />
          </div>
          <div className="col-span-2 flex justify-end gap-2 mt-2">
            <button className="border rounded-lg px-4 py-2 text-sm" onClick={() => setMostrarForm(false)}>Cancelar</button>
            <button className="bg-green-600 text-white rounded-lg px-4 py-2 text-sm" onClick={agregar}>Agregar</button>
          </div>
        </div>
      )}

      {confirmarEliminar && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center justify-between">
          <span className="text-sm text-red-700">¿Eliminar este repuesto? Esta acción no se puede deshacer.</span>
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
              {["Repuesto","Tipo","Proveedor","Costo",""].map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {repuestos.map((r) => (
              <tr key={r.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">{r.nombre}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${r.tipo === "nuevo" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                    {r.tipo === "nuevo" ? "Nuevo" : "Usado"}
                  </span>
                </td>
                <td className="px-4 py-3">{r.proveedor}</td>
                <td className="px-4 py-3">${r.costo.toLocaleString("es-CO")}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => setConfirmarEliminar(r.id)}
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

export default Inventario;