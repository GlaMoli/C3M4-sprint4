import { useState, useEffect } from "react";

export const useFavoritos = () => {
  const [favoritos, setFavoritos] = useState(() => {
    const stored = localStorage.getItem("favoritos");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  const toggleFavorito = (personaje) => {
    const yaEsta = favoritos.some((fav) => fav.id === personaje.id);
    if (yaEsta) {
      setFavoritos(favoritos.filter((fav) => fav.id !== personaje.id));
    } else {
      const personajeSimple = {
        id: personaje.id,
        name: personaje.name,
        image: personaje.image,
        status: personaje.status,
        species: personaje.species,
        gender: personaje.gender,
      };
      setFavoritos([...favoritos, personajeSimple]);
    }
  };

  return { favoritos, toggleFavorito };
};
