const TarjetaPersonaje = ({ personaje, onToggleFavorito, esFavorito }) => {
  return (
    <div className="bg-white shadow-md rounded p-4">
      <img src={personaje.image} alt={personaje.name} className="w-full h-48 object-cover rounded" />
      <h3 className="text-lg font-bold mt-2">{personaje.name}</h3>
      <p className="text-sm text-gray-600">{personaje.species} - {personaje.status}</p>
      <button
        onClick={() => onToggleFavorito(personaje)}
        className={`mt-2 px-4 py-1 rounded text-white ${esFavorito ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"}`}
      >
        {esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
      </button>
    </div>
  );
};

export default TarjetaPersonaje;
