import { useState } from "react";

const initialMensajes = [
  { id: 1, remitente: "taller", texto: "Hola Juliana, recibimos su Corolla. Iniciamos el diagnóstico de frenos.", hora: "9:15am" },
  { id: 2, remitente: "cliente", texto: "Perfecto, ¿cuánto tiempo aproximadamente tarda?", hora: "9:22am" },
  { id: 3, remitente: "taller", texto: "Estimamos 2 días hábiles. Le avisamos al cambiar el estado.", hora: "9:30am" },
  { id: 4, remitente: "cliente", texto: "Gracias, quedo pendiente.", hora: "9:31am" },
];

const ordenes = [
  { id: "ABC-123", label: "ABC-123 — Juliana Pérez (Toyota Corolla)" },
  { id: "XYZ-456", label: "XYZ-456 — Marcos Reyes (Chevrolet Spark)" },
];

function Chat() {
  const [mensajes, setMensajes] = useState(initialMensajes);
  const [texto, setTexto] = useState("");
  const [ordenActiva, setOrdenActiva] = useState(ordenes[0].id);

  function enviar() {
    if (!texto.trim()) return;
    const nuevo = {
      id: Date.now(),
      remitente: "taller",
      texto: texto.trim(),
      hora: new Date().toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" }),
    };
    setMensajes([...mensajes, nuevo]);
    setTexto("");
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Chat taller — cliente</h1>

      <div className="mb-4">
        <label className="text-xs text-gray-500 block mb-1">Orden activa</label>
        <select
          className="border rounded-lg px-3 py-2 text-sm"
          value={ordenActiva}
          onChange={(e) => setOrdenActiva(e.target.value)}
        >
          {ordenes.map((o) => (
            <option key={o.id} value={o.id}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="bg-white border rounded-lg p-4">
        <div className="flex flex-col gap-2 mb-4 max-h-72 overflow-y-auto">
          {mensajes.map((m) => (
            <div key={m.id} className={`max-w-sm px-3 py-2 rounded-xl text-sm ${m.remitente === "taller" ? "bg-green-600 text-white self-start rounded-bl-sm" : "bg-gray-100 text-gray-800 self-end rounded-br-sm"}`}>
              {m.texto}
              <div className={`text-xs mt-1 ${m.remitente === "taller" ? "text-green-100" : "text-gray-400"}`}>
                {m.remitente === "taller" ? "Taller" : "Cliente"} · {m.hora}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="border rounded-full px-4 py-2 text-sm flex-1"
            placeholder="Escribe un mensaje al cliente..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && enviar()}
          />
          <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm" onClick={enviar}>
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;