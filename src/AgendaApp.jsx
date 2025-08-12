// Mi agenda personal hecha en React
// Aquí guardo mis contactos y manejo todo desde este componente principal
import React, { useState, useEffect } from 'react';
import FormularioContacto from './FormularioContacto';
import ListaContactos from './ListaContactos';
import BuscadorContactos from './BuscadorContactos';
import './App.css';

const AgendaApp = () => {
  // Estado para la lista de mis amigos y conocidos
  const [misContactos, setMisContactos] = useState([]);
  // Estado para lo que escribo en el buscador
  const [busqueda, setBusqueda] = useState('');
  // Mensaje para mostrarle al usuario (o sea, a mí)
  const [mensaje, setMensaje] = useState('');

  // Cuando abro la app, recupero mis contactos guardados
  useEffect(() => {
    const guardados = localStorage.getItem('misContactos');
    if (guardados) {
      setMisContactos(JSON.parse(guardados));
    }
  }, []);

  // Cada vez que cambio la lista, la guardo en localStorage
  useEffect(() => {
    localStorage.setItem('misContactos', JSON.stringify(misContactos));
  }, [misContactos]);

  // Agrego un nuevo contacto si el correo no está repetido
  const agregarContacto = (contactoNuevo) => {
    if (misContactos.some(c => c.correo === contactoNuevo.correo)) {
      setMensaje('¡Ojo! Ese correo ya está en tu agenda.');
      return;
    }
    setMisContactos([...misContactos, contactoNuevo]);
    setMensaje('¡Listo! Agregaste un nuevo contacto.');
  };

  // Elimino un contacto por correo
  const eliminarContacto = (correo) => {
    setMisContactos(misContactos.filter(c => c.correo !== correo));
    setMensaje('Contacto borrado. ¡Menos es más!');
  };

  // Solo muestro los contactos que coinciden con lo que busco
  const contactosFiltrados = misContactos.filter(c =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    c.correo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div>
      <h1>Mi Agenda Personal</h1>
      {/* Aquí agrego nuevos contactos */}
      <FormularioContacto agregarContacto={agregarContacto} />
      {/* Buscador para filtrar mis contactos */}
      <BuscadorContactos setFiltro={setBusqueda} />
      {/* Mensaje personalizado para el usuario */}
      {mensaje && <p style={{ color: 'teal', fontWeight: 'bold' }}>{mensaje}</p>}
      {/* Lista de contactos filtrados */}
      <ListaContactos contactos={contactosFiltrados} eliminarContacto={eliminarContacto} />
    </div>
  );
};

export default AgendaApp;
