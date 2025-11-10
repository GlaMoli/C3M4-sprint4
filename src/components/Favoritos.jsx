const Favoritos = ({ favoritos, onEliminar }) => {
  if (favoritos.length === 0) {
    return <p className="text-center text-gray-500 mt-4">No hay favoritos guardados.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {favoritos.map((personaje) => (
        <div key={personaje.id} className="bg-white shadow-md rounded p-4">
          <img src={personaje.image} alt={personaje.name} className="w-full h-48 object-cover rounded" />
          <h3 className="text-lg font-bold mt-2">{personaje.name}</h3>
          <p className="text-sm text-gray-600">{personaje.species} - {personaje.status}</p>
          <button
            onClick={() => onEliminar(personaje)}
            className="mt-2 px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
};

export default Favoritos;
