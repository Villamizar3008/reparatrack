import { useState } from "react";

const estadoEstilos = {
  recibido: "bg-blue-100 text-blue-700",
  diagnostico: "bg-yellow-100 text-yellow-700",
  reparacion: "bg-purple-100 text-purple-700",
  listo: "bg-green-100 text-green-700",
};

const estadoLabels = {
  recibido: "Recibido",
  diagnostico: "En diagnóstico",
  reparacion: "En reparación",
  listo: "Listo",
};

const initialOrdenes = [
  { id: 1, placa: "ABC-123", vehiculo: "Toyota Corolla 2019", propietario: "Juliana Pérez", tecnico: "Carlos R.", estado: "reparacion", descripcion: "Falla en sistema de frenos delanteros.", fecha: "09/06/2026" },
  { id: 2, placa: "XYZ-456", vehiculo: "Chevrolet Spark 2021", propietario: "Marcos Reyes", tecnico: "Andrés M.", estado: "diagnostico", descripcion: "Luz de motor encendida, posible falla en sensor O2.", fecha: "10/06/2026" },
  { id: 3, placa: "DEF-789", vehiculo: "Renault Logan 2018", propietario: "Clara Moreno", tecnico: "Luis P.", estado: "listo", descripcion: "Cambio de aceite y filtro.", fecha: "08/06/2026" },
];

function Ordenes({ onCambiarEstado }) {
  const [ordenes, setOrdenes] = useState(initialOrdenes);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [confirmarEliminar, setConfirmarEliminar] = useState(null);
  const [form, setForm] = useState({ placa: "", vehiculo: "", propietario: "", tecnico: "", descripcion: "" });

  function cambiarEstado(id, nuevoEstado) {
    if (!nuevoEstado) return;
    const orden = ordenes.find((o) => o.id === id);
    setOrdenes(ordenes.map((o) => o.id === id ? { ...o, estado: nuevoEstado } : o));
    if (orden && onCambiarEstado) {
      onCambiarEstado(orden.placa, orden.vehiculo, nuevoEstado);
    }
  }

  function agregar() {
    if (!form.placa || !form.descripcion) return;
    const nueva = {
      ...form,
      id: Date.now(),
      estado: "recibido",
      fecha: new Date().toLocaleDateString("es-CO"),
    };
    setOrdenes([...ordenes, nueva]);
    setForm({ placa: "", vehiculo: "", propietario: "", tecnico: "", descripcion: "" });
    setMostrarForm(false);
    if (onCambiarEstado) onCambiarEstado(nueva.placa, nueva.vehiculo, "recibido");
  }

  function eliminar(id) {
    setOrdenes(ordenes.filter((o) => o.id !== id));
    setConfirmarEliminar(null);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Órdenes de trabajo</h1>

      <div className="flex justify-end mb-4">
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm" onClick={() => setMostrarForm(!mostrarForm)}>
          + Nueva orden
        </button>
      </div>

      {mostrarForm && (
        <div className="bg-white border rounded-lg p-4 mb-4 grid grid-cols-2 gap-3">
          {[["placa","Placa"],["vehiculo","Vehículo"],["propietario","Propietario"],["tecnico","Técnico"]].map(([key, label]) => (
            <div key={key}>
              <label className="text-xs text-gray-500">{label}</label>
              <input className="border rounded px-2 py-1 text-sm w-full mt-1" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
          <div className="col-span-2">
            <label className="text-xs text-gray-500">Descripción del problema</label>
            <input className="border rounded px-2 py-1 text-sm w-full mt-1" value={form.descripcion} onChange={(e) => setForm({ ...form, descripcion: e.target.value })} />
          </div>
          <div className="col-span-2 flex justify-end gap-2 mt-2">
            <button className="border rounded-lg px-4 py-2 text-sm" onClick={() => setMostrarForm(false)}>Cancelar</button>
            <button className="bg-green-600 text-white rounded-lg px-4 py-2 text-sm" onClick={agregar}>Crear orden</button>
          </div>
        </div>
      )}

      {confirmarEliminar && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-center justify-between">
          <span className="text-sm text-red-700">¿Eliminar esta orden? Esta acción no se puede deshacer.</span>
          <div className="flex gap-2">
            <button className="border rounded-lg px-3 py-1.5 text-sm" onClick={() => setConfirmarEliminar(null)}>Cancelar</button>
            <button className="bg-red-600 text-white rounded-lg px-3 py-1.5 text-sm" onClick={() => eliminar(confirmarEliminar)}>Eliminar</button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3">
        {ordenes.map((o) => (
          <div key={o.id} className="bg-white border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-sm">{o.placa} — {o.vehiculo}</span>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-1 rounded-full ${estadoEstilos[o.estado]}`}>
                  {estadoLabels[o.estado]}
                </span>
                <select
                  className="border rounded px-2 py-1 text-xs"
                  defaultValue=""
                  onChange={(e) => cambiarEstado(o.id, e.target.value)}
                >
                  <option value="" disabled>Cambiar estado</option>
                  {Object.entries(estadoLabels).map(([val, label]) => (
                    <option key={val} value={val}>{label}</option>
                  ))}
                </select>
                <button
                  onClick={() => setConfirmarEliminar(o.id)}
                  className="text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-2 py-1 rounded-lg"
                >
                  🗑 Eliminar
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-400 mb-2">
              Propietario: {o.propietario} · Técnico: {o.tecnico} · Creada: {o.fecha}
            </div>
            <div className="text-sm text-gray-600">{o.descripcion}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ordenes;