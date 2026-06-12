import { useState } from "react";
import { supabase } from "../supabaseClient";

function Login({ onLogin }) {
  const [vista, setVista] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [placa, setPlaca] = useState("");
  const [modo, setModo] = useState("login");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function entrarTaller() {
    setError("");
    setCargando(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({
      email: "admin@reparatrack.com",
      password: password,
    });
    setCargando(false);
    if (err) { setError("Contraseña incorrecta."); return; }
    onLogin("admin", { nombre: "Administrador", email: "admin@reparatrack.com" });
  }

  async function loginCliente() {
    setError("");
    setCargando(true);
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    setCargando(false);
    if (err) { setError("Correo o contraseña incorrectos."); return; }
    const { data: perfil } = await supabase.from("perfiles").select("*").eq("id", data.user.id).single();
    onLogin("cliente", { nombre: perfil?.nombre, placa: perfil?.placa, id: data.user.id });
  }

  async function registrarCliente() {
    setError("");
    if (!nombre || !email || !password || !placa) { setError("Completa todos los campos."); return; }
    setCargando(true);
    const { data, error: err } = await supabase.auth.signUp({ email, password });
    if (err) { setError(err.message); setCargando(false); return; }
    await supabase.from("perfiles").insert({
      id: data.user.id,
      nombre,
      rol: "cliente",
      placa: placa.toUpperCase(),
    });
    setCargando(false);
    setError("");
    setModo("login");
    setEmail("");
    setPassword("");
    alert("Cuenta creada. Ahora inicia sesión.");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">

      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">R</div>
        <span className="text-2xl font-semibold">ReparaTrack</span>
      </div>

      {!vista && (
        <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
          <button
            onClick={() => setVista("taller")}
            className="bg-white border-2 border-gray-200 hover:border-green-500 rounded-xl p-6 text-center transition-all"
          >
            <div className="text-4xl mb-3">🔧</div>
            <div className="font-semibold text-gray-800">Soy del taller</div>
            <div className="text-xs text-gray-400 mt-1">Panel de gestión</div>
          </button>
          <button
            onClick={() => setVista("cliente")}
            className="bg-white border-2 border-gray-200 hover:border-green-500 rounded-xl p-6 text-center transition-all"
          >
            <div className="text-4xl mb-3">👤</div>
            <div className="font-semibold text-gray-800">Soy cliente</div>
            <div className="text-xs text-gray-400 mt-1">Consulta tu reparación</div>
          </button>
        </div>
      )}

      {vista === "taller" && (
        <div className="bg-white border rounded-xl p-6 w-full max-w-sm">
          <h2 className="font-semibold text-base mb-4">Acceso al taller</h2>
          <div className="mb-4">
            <label className="text-xs text-gray-500">Contraseña</label>
            <input
              className="border rounded-lg px-3 py-2 text-sm w-full mt-1"
              type="password"
              placeholder="Contraseña de administrador"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && entrarTaller()}
            />
          </div>
          {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
          <button
            onClick={entrarTaller}
            disabled={cargando}
            className="bg-green-600 text-white w-full py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
          <button onClick={() => { setVista(null); setError(""); }} className="text-xs text-gray-400 mt-3 w-full text-center block">
            ← Volver
          </button>
        </div>
      )}

      {vista === "cliente" && (
        <div className="bg-white border rounded-xl p-6 w-full max-w-sm">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => { setModo("login"); setError(""); }}
              className={`flex-1 py-1.5 rounded-lg text-sm border ${modo === "login" ? "bg-green-600 text-white border-green-600" : "text-gray-500 border-gray-200"}`}
            >
              Iniciar sesión
            </button>
            <button
              onClick={() => { setModo("registro"); setError(""); }}
              className={`flex-1 py-1.5 rounded-lg text-sm border ${modo === "registro" ? "bg-green-600 text-white border-green-600" : "text-gray-500 border-gray-200"}`}
            >
              Registrarse
            </button>
          </div>

          {modo === "registro" && (
            <div className="mb-3">
              <label className="text-xs text-gray-500">Nombre completo</label>
              <input
                className="border rounded-lg px-3 py-2 text-sm w-full mt-1"
                placeholder="Ej: Juliana Pérez"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
          )}

          {modo === "registro" && (
            <div className="mb-3">
              <label className="text-xs text-gray-500">Placa del vehículo</label>
              <input
                className="border rounded-lg px-3 py-2 text-sm w-full mt-1 uppercase"
                placeholder="Ej: ABC-123"
                value={placa}
                onChange={(e) => setPlaca(e.target.value)}
              />
            </div>
          )}

          <div className="mb-3">
            <label className="text-xs text-gray-500">Correo electrónico</label>
            <input
              className="border rounded-lg px-3 py-2 text-sm w-full mt-1"
              type="email"
              placeholder="tucorreo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-500">Contraseña</label>
            <input
              className="border rounded-lg px-3 py-2 text-sm w-full mt-1"
              type="password"
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && (modo === "login" ? loginCliente() : registrarCliente())}
            />
          </div>

          {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

          <button
            onClick={modo === "login" ? loginCliente : registrarCliente}
            disabled={cargando}
            className="bg-green-600 text-white w-full py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            {cargando ? "Cargando..." : modo === "login" ? "Iniciar sesión" : "Crear cuenta"}
          </button>

          <button onClick={() => { setVista(null); setError(""); }} className="text-xs text-gray-400 mt-3 w-full text-center block">
            ← Volver
          </button>
        </div>
      )}

      <p className="text-xs text-gray-300 mt-8">ReparaTrack · Sincelejo, Colombia</p>
    </div>
  );
}

export default Login;