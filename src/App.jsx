import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Vehiculos from "./components/Vehiculos";
import Ordenes from "./components/Ordenes";
import Inventario from "./components/Inventario";
import Chat from "./components/Chat";
import ClienteView from "./components/ClienteView";
import Notificaciones from "./components/Notificaciones";

const navAdmin = [
  { id: "dashboard",  label: "📊 Dashboard" },
  { id: "vehiculos",  label: "🚗 Vehículos" },
  { id: "ordenes",    label: "📋 Órdenes" },
  { id: "inventario", label: "📦 Inventario" },
  { id: "chat",       label: "💬 Chat" },
];

const navCliente = [
  { id: "c-estado",         label: "🔧 Mi reparación" },
  { id: "c-historial",      label: "📜 Historial" },
  { id: "c-chat",           label: "💬 Chat taller" },
  { id: "c-notificaciones", label: "🔔 Notificaciones" },
  { id: "c-solicitar",      label: "➕ Solicitar servicio" },
];

function App() {
  const [rol, setRol] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [seccion, setSeccion] = useState("dashboard");
  const [notificaciones, setNotificaciones] = useState([]);
  const [notifNoLeidas, setNotifNoLeidas] = useState(0);

  function handleLogin(rolSeleccionado, datosUsuario) {
    setRol(rolSeleccionado);
    setUsuario(datosUsuario);
    setSeccion(rolSeleccionado === "admin" ? "dashboard" : "c-estado");
  }

  function handleLogout() {
    setRol(null);
    setUsuario(null);
    setSeccion("dashboard");
    setNotificaciones([]);
    setNotifNoLeidas(0);
  }

  function agregarNotificacion(placa, vehiculo, estado) {
    const nueva = {
      id: Date.now(),
      placa,
      vehiculo,
      estado,
      fecha: new Date().toLocaleString("es-CO", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit",
      }),
    };
    setNotificaciones((prev) => [nueva, ...prev]);
    setNotifNoLeidas((prev) => prev + 1);
  }

  if (!rol) return <Login onLogin={handleLogin} />;

  const navActual = rol === "admin" ? navAdmin : navCliente;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <header className="bg-white border-b px-6 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-green-600 rounded-md flex items-center justify-center text-white text-xs font-bold">R</div>
          <span className="font-semibold text-base">ReparaTrack</span>
        </div>
        <div className="ml-2 text-sm text-gray-400">
          {rol === "admin" ? "🔧 Panel Administrador" : `👤 ${usuario?.nombre}`}
        </div>
        <div className="ml-auto flex items-center gap-3">
          {rol === "cliente" && (
            <button
              onClick={() => { setSeccion("c-notificaciones"); setNotifNoLeidas(0); }}
              className="relative p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
            >
              🔔
              {notifNoLeidas > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  {notifNoLeidas}
                </span>
              )}
            </button>
          )}
          <button
            onClick={handleLogout}
            className="px-4 py-1.5 rounded-lg text-sm border border-gray-200 text-gray-500 hover:bg-gray-50"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside className="w-52 bg-white border-r py-4 px-3 flex flex-col gap-1">
          {navActual.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setSeccion(item.id);
                if (item.id === "c-notificaciones") setNotifNoLeidas(0);
              }}
              className={`text-left px-3 py-2 rounded-lg text-sm flex justify-between items-center ${
                seccion === item.id
                  ? "bg-green-50 text-green-700 font-semibold"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {item.label}
              {item.id === "c-notificaciones" && notifNoLeidas > 0 && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {notifNoLeidas}
                </span>
              )}
            </button>
          ))}
        </aside>

        <main className="flex-1 overflow-y-auto">
          {rol === "admin" && seccion === "dashboard"   && <Dashboard />}
          {rol === "admin" && seccion === "vehiculos"   && <Vehiculos />}
          {rol === "admin" && seccion === "ordenes"     && <Ordenes onCambiarEstado={agregarNotificacion} />}
          {rol === "admin" && seccion === "inventario"  && <Inventario />}
          {rol === "admin" && seccion === "chat"        && <Chat />}
          {rol === "cliente" && seccion === "c-estado"         && <ClienteView usuario={usuario} seccionInicial="estado" />}
          {rol === "cliente" && seccion === "c-historial"      && <ClienteView usuario={usuario} seccionInicial="historial" />}
          {rol === "cliente" && seccion === "c-chat"           && <ClienteView usuario={usuario} seccionInicial="chat" />}
          {rol === "cliente" && seccion === "c-solicitar"      && <ClienteView usuario={usuario} seccionInicial="solicitar" />}
          {rol === "cliente" && seccion === "c-notificaciones" && <Notificaciones notificaciones={notificaciones} />}
        </main>
      </div>
    </div>
  );
}

export default App;