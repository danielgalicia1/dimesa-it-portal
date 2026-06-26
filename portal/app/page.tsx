export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-3xl text-center">

        <h1 className="text-5xl font-bold text-slate-800">
          DIMESA IT Portal
        </h1>

        <p className="mt-6 text-xl text-slate-600">
          Plataforma Integral para la Gestión del Área de Tecnologías de la Información
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4">

          <div className="rounded-xl border p-6">
            📦
            <h2 className="mt-3 font-semibold">
              Inventario
            </h2>
          </div>

          <div className="rounded-xl border p-6">
            🔑
            <h2 className="mt-3 font-semibold">
              Credenciales
            </h2>
          </div>

          <div className="rounded-xl border p-6">
            📄
            <h2 className="mt-3 font-semibold">
              Licencias
            </h2>
          </div>

          <div className="rounded-xl border p-6">
            🛠️
            <h2 className="mt-3 font-semibold">
              Mantenimientos
            </h2>
          </div>

        </div>

      </div>
    </main>
  );
}