import React, { useEffect, useState } from "react";

export default function SpecialOffer() {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 55); // 55 days later

    const interval = setInterval(() => {
      const now = new Date();
      const diff = endDate - now;

      if (diff <= 0) {
        setTimeLeft("Offre expirée");
        clearInterval(interval);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft(`${days}j ${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto flex justify-center items-center">
      <div className="flex flex-col md:flex-row w-full mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-transform duration-300 hover:-translate-y-1">
        {/* Image Section */}
        <div className="md:w-1/2 w-full">
          <img
            // src="https://via.placeholder.com/500x600?text=Medico+Pillow"
            alt="Medico Pillow"
            className="w-full h-full object-cover md:rounded-l-2xl"
          />
        </div>
        {/* Info Section */}
        <div className="md:w-1/2 w-full p-8 flex flex-col justify-between">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-green-700 font-bold text-2xl">
              Offre Spéciale
            </h2>
            <div className="bg-gradient-to-r from-orange-600 to-yellow-500 text-white px-5 py-3 rounded-xl shadow-md text-center">
              <div className="text-xl font-bold">600 TND</div>
              <div className="text-sm font-medium">{timeLeft}</div>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold mb-4">
            Medico Pillow (Matelas Ortho-Médical)
          </h3>

          {/* Features */}
          <ul className="space-y-2 text-gray-600 text-lg mb-6">
            <li>✅ Couche de mousse haute densité 28/30</li>
            <li>✅ Supporte jusqu'à 110kg par personne</li>
            <li>✅ Réversible : face souple / face ferme</li>
            <li>✅ Épaisseur 32cm</li>
            <li>✅ Tissu anti acarien & retardateur de flamme</li>
            <li>✅ 80 ressorts par m², garantie 9 ans</li>
          </ul>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-green-600 to-green-800 text-white text-lg font-bold py-3 px-6 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 hover:from-green-500 hover:to-green-700">
            🛒 Acheter Maintenant
          </button>
        </div>
      </div>
    </div>
  );
}
