import { useState } from "react";

const Buscador = ({ onBuscar }) => {
  const [nombre, setNombre] = useState("");
  const [cantidad, setCantidad] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    onBuscar(nombre, cantidad);
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="flex flex-col md:flex-row gap-4 items-center justify-center p-4 bg-gray-100 dark:bg-gray-800 rounded shadow"
>
  <input
    type="text"
    placeholder="Nombre del personaje"
    value={nombre}
    onChange={(e) => setNombre(e.target.value)}
    className="border p-2 rounded w-full md:w-1/3 bg-white text-black dark:bg-gray-700 dark:text-white"
  />
  <input
    type="number"
    min="1"
    max="50"
    value={cantidad}
    onChange={(e) => setCantidad(Number(e.target.value))}
    className="border p-2 rounded w-24 bg-white text-black dark:bg-gray-700 dark:text-white"
  />
  <button
    type="submit"
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
  >
    Buscar
  </button>
</form>

  );
};

export default Buscador;
