import { useState } from "react";

const estadosPasos = ["Recibido", "En diagnóstico", "En reparación", "Listo"];

const estadoIndex = {
  recibido: 0,
  diagnostico: 1,
  reparacion: 2,
  listo: 3,
};

const historialBase = [
  { fecha: "Ene 2026", descripcion: "Cambio de aceite + filtro", repuestos: "Filtro aceite", estado: "Completado" },
  { fecha: "Sep 2025", descripcion: "Revisión técnico-mecánica", repuestos: "—", estado: "Completado" },
];

const mensajesBase = [
  { id: 1, remitente: "taller", texto: "Hola, recibimos tu vehículo. Iniciamos el diagnóstico.", hora: "9:15am" },
  { id: 2, remitente: "cliente", texto: "Perfecto, ¿cuánto tiempo tarda?", hora: "9:22am" },
  { id: 3, remitente: "taller", texto: "Estimamos 2 días hábiles.", hora: "9:30am" },
];

function ClienteView({ usuario, seccionInicial = "estado" }) {
  const [seccion, setSeccion] = useState(seccionInicial);
  const [mensajes, setMensajes] = useState(mensajesBase);
  const [texto, setTexto] = useState("");
  const [mostrarFormOrden, setMostrarFormOrden] = useState(false);
  const [descripcion, setDescripcion] = useState("");
  const [ordenSolicitada, setOrdenSolicitada] = useState(null);

  const estadoActual = 2;

  function enviar() {
    if (!texto.trim()) return;
    setMensajes([...mensajes, {
      id: Date.now(),
      remitente: "cliente",
      texto: texto.trim(),
      hora: new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
    }]);
    setTexto("");
  }

  function solicitarOrden() {
    if (!descripcion.trim()) return;
    setOrdenSolicitada({
      descripcion: descripcion.trim(),
      fecha: new Date().toLocaleDateString("es-CO"),
      estado: "pendiente",
    });
    setDescripcion("");
    setMostrarFormOrden(false);
  }

  return (
    <div className="p-6">

      <div className="bg-white border rounded-lg p-4 mb-4 flex items-center gap-4">
        <div className="w-11 h-11 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold text-base">
          {usuario?.nombre?.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="font-semibold">{usuario?.nombre}</div>
          <div className="text-xs text-gray-400">Placa: {usuario?.placa}</div>
        </div>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {[["estado","🔧 Mi reparación"],["historial","📜 Historial"],["chat","💬 Chat"],["solicitar","➕ Solicitar servicio"]].map(([key, label]) => (
          <button
            key={key}
            className={`px-4 py-2 rounded-lg text-sm border ${seccion === key ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600 border-gray-200"}`}
            onClick={() => setSeccion(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {seccion === "estado" && (
        <div className="bg-white border rounded-lg p-4">
          <div className="font-semibold text-sm mb-1">Estado de tu reparación</div>
          <div className="text-xs text-gray-400 mb-4">Placa {usuario?.placa} · Falla en sistema de frenos delanteros</div>
          <div className="flex items-center mb-4">
            {estadosPasos.map((paso, i) => (
              <div key={paso} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 ${i < estadoActual ? "bg-green-600 border-green-600 text-white" : i === estadoActual ? "border-green-600 text-green-600" : "border-gray-300 text-gray-300"}`}>
                    {i < estadoActual ? "✓" : i + 1}
                  </div>
                  <div className={`text-xs mt-1 text-center ${i <= estadoActual ? "text-gray-700" : "text-gray-300"}`}>{paso}</div>
                </div>
                {i < estadosPasos.length - 1 && (
                  <div className={`h-0.5 flex-1 mb-4 ${i < estadoActual ? "bg-green-600" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600">
            <span className="font-semibold">Nota del taller:</span> Se reemplazaron pastillas delanteras y disco izquierdo. Pendiente ajuste final.
          </div>
        </div>
      )}

      {seccion === "historial" && (
        <div className="bg-white border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-400 border-b">
                {["Fecha","Descripción","Repuestos","Estado"].map(h => (
                  <th key={h} className="px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {historialBase.map((h, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3">{h.fecha}</td>
                  <td className="px-4 py-3">{h.descripcion}</td>
                  <td className="px-4 py-3">{h.repuestos}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">{h.estado}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {seccion === "chat" && (
        <div className="bg-white border rounded-lg p-4">
          <div className="flex flex-col gap-2 mb-4 max-h-72 overflow-y-auto">
            {mensajes.map((m) => (
              <div key={m.id} className={`max-w-sm px-3 py-2 rounded-xl text-sm ${m.remitente === "taller" ? "bg-green-600 text-white self-start rounded-bl-sm" : "bg-gray-100 text-gray-800 self-end rounded-br-sm"}`}>
                {m.texto}
                <div className={`text-xs mt-1 ${m.remitente === "taller" ? "text-green-100" : "text-gray-400"}`}>
                  {m.remitente === "taller" ? "Taller" : "Yo"} · {m.hora}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              className="border rounded-full px-4 py-2 text-sm flex-1"
              placeholder="Escribe un mensaje al taller..."
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && enviar()}
            />
            <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm" onClick={enviar}>Enviar</button>
          </div>
        </div>
      )}

      {seccion === "solicitar" && (
        <div className="bg-white border rounded-lg p-4">
          <div className="font-semibold text-sm mb-3">Solicitar nuevo servicio</div>

          {ordenSolicitada ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-yellow-700 mb-1">✅ Solicitud enviada — pendiente de aprobación</div>
              <div className="text-sm text-gray-600 mb-1"><span className="font-semibold">Descripción:</span> {ordenSolicitada.descripcion}</div>
              <div className="text-xs text-gray-400">Enviada el {ordenSolicitada.fecha} · El taller confirmará pronto</div>
              <button
                className="mt-3 text-xs text-gray-400 underline"
                onClick={() => setOrdenSolicitada(null)}
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">
                Describe el problema o servicio que necesitas. El taller revisará tu solicitud y la aprobará para crear la orden oficial.
              </p>
              <div className="mb-3">
                <label className="text-xs text-gray-500">Placa</label>
                <input className="border rounded-lg px-3 py-2 text-sm w-full mt-1 bg-gray-50" value={usuario?.placa} readOnly />
              </div>
              <div className="mb-4">
                <label className="text-xs text-gray-500">Describe el problema</label>
                <textarea
                  className="border rounded-lg px-3 py-2 text-sm w-full mt-1 h-24 resize-none"
                  placeholder="Ej: El carro hace un ruido al frenar, la luz del motor está encendida..."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>
              <button
                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold w-full"
                onClick={solicitarOrden}
              >
                Enviar solicitud al taller
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ClienteView;