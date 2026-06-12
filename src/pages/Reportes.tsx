import { useState, useEffect } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

// Definimos la estructura de los datos que esperamos del API
interface FraudReport {
  id: number;
  impostorDetails: string;
  contactInfo: string;
  comments: string;
  createdAt: string;
}

const Reportes = () => {
  const [reportes, setReportes] = useState<FraudReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Función para obtener los datos reales del Backend
    const fetchReportes = async () => {
      try {
        const response = await fetch('https://examenprograb.runasp.net/api/Frauds');
        
        if (response.ok) {
          const data = await response.json();
          setReportes(data); // Guardamos los datos reales en el estado
        } else {
          console.error("Error al obtener los reportes. Código de estado:", response.status);
        }
      } catch (error) {
        console.error("Error de conexión con el servidor:", error);
      } finally {
        setLoading(false); // Quitamos el mensaje de "Cargando..."
      }
    };

    fetchReportes();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-24 mt-20">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Reportes de Fraude Registrados
        </h1>

        {loading ? (
          <div className="text-center text-gray-600">
            <p>Cargando reportes...</p>
          </div>
        ) : reportes.length === 0 ? (
          <div className="text-center text-gray-600 bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <p>No hay reportes registrados aún en la base de datos.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reportes.map((reporte) => (
              <div key={reporte.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
                <h2 className="font-bold text-lg text-gray-800 mb-2 truncate" title={reporte.impostorDetails}>
                  {reporte.impostorDetails}
                </h2>
                <p className="text-sm text-gray-600 mb-3">
                  <span className="font-semibold">Contacto:</span> {reporte.contactInfo || "No brindado"}
                </p>
                <p className="text-gray-700 text-sm mb-4 line-clamp-3" title={reporte.comments}>
                  {reporte.comments}
                </p>
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400">
                    Fecha de reporte: {new Date(reporte.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Reportes;