import React from 'react'
import Loader from "./components/Loader";
import { useState, useMemo, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaSun, FaMoon } from "react-icons/fa"; // 🌗 Iconos de tema
import ClipLoader from "react-spinners/ClipLoader";
import Buscador from "./components/Buscador";
import TarjetaPersonaje from "./components/TarjetaPersonaje";
import Favoritos from "./components/Favoritos";
import { useFavoritos } from "./hooks/useFavoritos";

const App = () => {
  const { favoritos, toggleFavorito } = useFavoritos();
  const [personajes, setPersonajes] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🌗 Estado de tema con persistencia
  const [modoOscuro, setModoOscuro] = useState(() => {
    const guardado = localStorage.getItem("modoOscuro");
    return guardado === "true";
  });

  useEffect(() => {
    localStorage.setItem("modoOscuro", modoOscuro);
  }, [modoOscuro]);

  const toggleModo = () => setModoOscuro(!modoOscuro);

  const favoritosIds = useMemo(() => favoritos.map((f) => f.id), [favoritos]);

  const buscarPersonajes = async (nombre, cantidad) => {
    setLoading(true);
    try {
      const response = await axios.get(`https://rickandmortyapi.com/api/character/?name=${nombre}`);
      const resultados = response.data.results.slice(0, cantidad);
      setPersonajes(resultados);
      toast.success("Personajes cargados correctamente");
    } catch (error) {
      setPersonajes([]);
      toast.error("Error al obtener personajes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${modoOscuro ? "bg-gray-900 text-white" : "bg-green-50 text-black"}`}>
      {/* 🌗 Botón de cambio de tema */}
      <div className="absolute top-4 right-4">
        <button onClick={toggleModo} className="text-2xl focus:outline-none">
          {modoOscuro ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-yellow-300" />}
        </button>
      </div>

      <h1 className="text-3xl font-bold text-center py-6 text-blue-900">Buscador de Personajes</h1>

      <Buscador onBuscar={buscarPersonajes} />

      {loading ? (
        <div className="flex justify-center items-center h-32">
          <Loader/>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {personajes.map((personaje) => (
            <TarjetaPersonaje
              key={personaje.id}
              personaje={personaje}
              onToggleFavorito={toggleFavorito}
              esFavorito={favoritosIds.includes(personaje.id)}
            />
          ))}
        </div>
      )}

      <h2 className="text-2xl font-semibold text-center mt-8 text-blue-900">⭐ Favoritos</h2>
      <Favoritos favoritos={favoritos} onEliminar={toggleFavorito} />

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default App;
