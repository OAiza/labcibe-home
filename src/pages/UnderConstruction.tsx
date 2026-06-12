import { useState } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import heroImage from "@/assets/hero-cyber.jpg";

const UnderConstruction = () => {
  // Estados para guardar la información del formulario
  const [impostorName, setImpostorName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");

  // Función que se ejecuta al darle al botón "Enviar"
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación: Evitar envíos vacíos
    if (!impostorName.trim() || !contactInfo.trim() || !comments.trim()) {
      setError("Por favor, complete todos los campos para enviar el reporte.");
      return;
    }

    setError("");
    
    // Construimos el objeto con los nombres EXACTOS que pide Swagger
    const fraudPayload = {
      impostorDetails: impostorName,
      contactInfo: contactInfo,
      comments: comments
    };

    try {
      const response = await fetch('https://examenprograb.runasp.net/api/Frauds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(fraudPayload)
      });

      if (response.ok) {
        alert("¡Reporte enviado exitosamente a Supabase!");
        // Limpiamos los campos del formulario después de enviarlo
        setImpostorName("");
        setContactInfo("");
        setComments("");
      } else {
        setError("Hubo un problema al enviar el reporte. Verifica el servidor.");
      }
    } catch (err) {
      console.error("Error de conexión:", err);
      setError("No hay conexión con el Backend. Asegúrate de que Visual Studio esté corriendo.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main
        id="main-content"
        className="relative flex-1 flex items-center justify-center overflow-hidden mt-20"
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-95" />
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15"
          style={{ backgroundImage: `url(${heroImage})` }}
        />

        <section className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl p-8 sm:p-10 text-left">
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Detalles sobre el impostor
            </h1>
            <p className="text-gray-600 mb-8">
              Comparta lo que sepa sobre quién decía ser el estafador.
            </p>

            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Nombre de la persona, empresa o entidad que decía ser el impostor <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  value={impostorName}
                  onChange={(e) => setImpostorName(e.target.value)}
                  placeholder="Ej: Juan Perez"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-800 mb-2">
                  Número, correo o usuario desde el que contactó
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="Ej: 11111111"
                />
              </div>

              <div className="pt-4">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Comentarios</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Describa lo que ocurrió con el mayor detalle posible. Mencione URLs, números, montos o fechas si las recuerda. No incluya contraseñas ni información bancaria completa.
                </p>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-3 min-h-[150px] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 resize-y"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="
                  w-full sm:w-auto px-8 py-3 
                  bg-blue-600 hover:bg-blue-700 
                  text-white font-semibold rounded-lg
                  cursor-pointer 
                  shadow-md transition-colors"
                >
                  Enviar reporte
                </button>
              </div>

            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default UnderConstruction;