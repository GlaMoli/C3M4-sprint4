const PersonajeDetalle = ({ personaje }) => {
  if (!personaje) {
    return (
      <div className="text-center text-gray-500 p-4">
        No hay datos del personaje disponibles.
      </div>
    );
  }

  const { name, species, status, gender, location, origin } = personaje;

  return (
    <div className="text-sm text-gray-700 mt-2 space-y-1">
      <p><strong>Nombre:</strong> {name}</p>
      <p><strong>Estado:</strong> {status}</p>
      <p><strong>Género:</strong> {gender}</p>
      <p><strong>Especie:</strong> {species}</p>
      <p><strong>Ubicación actual:</strong> {location?.name}</p>
      <p><strong>Origen:</strong> {origin?.name}</p>
    </div>
  );
};

export default PersonajeDetalle;
