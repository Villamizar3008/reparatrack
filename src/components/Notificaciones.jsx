const iconos = {
  recibido: "🔵",
  diagnostico: "🟡",
  reparacion: "🟣",
  listo: "🟢",
};

const labels = {
  recibido: "Recibido",
  diagnostico: "En diagnóstico",
  reparacion: "En reparación",
  listo: "Listo",
};

function Notificaciones({ notificaciones }) {
  if (notificaciones.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-semibold mb-4">Notificaciones</h1>
        <div className="bg-white border rounded-lg p-8 text-center text-gray-400 text-sm">
          No hay notificaciones aún. Los cambios de estado aparecerán aquí.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">
        Notificaciones
        {notificaciones.length > 0 && (
          <span className="ml-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
            {notificaciones.length}
          </span>
        )}
      </h1>
      <div className="flex flex-col gap-3">
        {notificaciones.map((n) => (
          <div key={n.id} className="bg-white border-l-4 border-green-500 rounded-lg p-4 flex gap-3 items-start">
            <span className="text-lg">{iconos[n.estado] || "🔔"}</span>
            <div className="flex-1">
              <div className="text-sm font-semibold">
                {n.placa} — {n.vehiculo}
              </div>
              <div className="text-sm text-gray-600 mt-0.5">
                Estado actualizado a <span className="font-semibold">{labels[n.estado]}</span>
              </div>
              <div className="text-xs text-gray-400 mt-1">{n.fecha}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notificaciones;