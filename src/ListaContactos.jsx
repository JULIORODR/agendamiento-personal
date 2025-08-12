// Mi lista de contactos guardados
import React from 'react';

const ListaContactos = ({ contactos, eliminarContacto }) => {
  return (
    <div>
      <h2>Mis contactos</h2>
      {/* Si no hay contactos, lo digo claro */}
      {contactos.length === 0 ? (
        <p>No tienes ningún contacto guardado todavía.</p>
      ) : (
        <ul>
          {/* Muestro cada contacto con su info */}
          {contactos.map(contacto => (
            <li key={contacto.correo}>
              <strong>{contacto.nombre}</strong> - {contacto.correo} - {contacto.telefono}
              {/* Botón para borrar el contacto */}
              <button onClick={() => eliminarContacto(contacto.correo)}>
                Borrar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListaContactos;
