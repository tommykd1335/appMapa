import './ExploreContainer.css';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
/* Tommy B Diaz Jose 2020-9949*/ 
const ExploreContainer = () => {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  const history = useHistory();

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();

    if (nombre && apellido && lat && lng) {
      history.push(`/mapa?nombre=${nombre}&apellido=${apellido}&lat=${lat}&lng=${lng}`);
    } else {
      alert('Faltan campos por llenar');
    }
  };

  return (
    <div className="formulario">
      <form onSubmit={enviar}>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre" />
        <input value={apellido} onChange={(e) => setApellido(e.target.value)} placeholder="Apellido" />
        <input value={lat} onChange={(e) => setLat(e.target.value)} placeholder="Latitud" />
        <input value={lng} onChange={(e) => setLng(e.target.value)} placeholder="Longitud" />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
};

export default ExploreContainer;
