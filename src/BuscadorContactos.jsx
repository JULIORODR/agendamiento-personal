// Mi buscador para encontrar contactos rápido
import React from 'react';

const BuscadorContactos = ({ setFiltro }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Escribe el nombre o correo para buscar"
        onChange={e => setFiltro(e.target.value)}
      />
    </div>
  );
};

export default BuscadorContactos;
