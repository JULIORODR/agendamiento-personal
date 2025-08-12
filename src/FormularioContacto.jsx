// Mi formulario para agregar amigos, colegas y conocidos
import React, { useState } from 'react';

const FormularioContacto = ({ agregarContacto }) => {
  // Estado para los datos del nuevo contacto
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [error, setError] = useState('');
  const [exito, setExito] = useState(''); // Mensaje para mí

  // Mi validación personalizada
  const validar = () => {
    if (!nombre || !correo || !telefono) {
      setError('¡No dejes campos vacíos!');
      setExito('');
      return false;
    }
    if (!correo.includes('@')) {
      setError('El correo debe tener un @, porfa.');
      setExito('');
      return false;
    }
    setError('');
    return true;
  };

  // Cuando envío el formulario, intento agregar el contacto
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validar()) {
      agregarContacto({ nombre, correo, telefono });
      setNombre('');
      setCorreo('');
      setTelefono('');
      setError('');
      setExito('¡Genial! Agregaste a alguien nuevo.');
    }
  };

  // Limpio los mensajes cuando escribo
  const handleChange = (setter) => (e) => {
    setter(e.target.value);
    setError('');
    setExito('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Agregar a mi agenda</h2>
      <label htmlFor="nombre">Nombre:</label>
      <input
        id="nombre"
        type="text"
        placeholder="¿Cómo se llama?"
        value={nombre}
        onChange={handleChange(setNombre)}
      />
      <label htmlFor="correo">Correo:</label>
      <input
        id="correo"
        type="email"
        placeholder="Correo electrónico"
        value={correo}
        onChange={handleChange(setCorreo)}
      />
      <label htmlFor="telefono">Teléfono:</label>
      <input
        id="telefono"
        type="text"
        placeholder="Número de teléfono"
        value={telefono}
        onChange={handleChange(setTelefono)}
      />
      <button type="submit" disabled={!nombre || !correo || !telefono || error}>Guardar contacto</button>
      {error && <p style={{ color: 'crimson', fontWeight: 'bold' }}>{error}</p>}
      {exito && <p style={{ color: 'green', fontWeight: 'bold' }}>{exito}</p>}
    </form>
  );
};

export default FormularioContacto;
