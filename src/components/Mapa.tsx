import { AdvancedMarker, APIProvider, Map, MapCameraChangedEvent, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import { useLocation, useHistory } from 'react-router-dom';
import { useState } from 'react';
/* Tommy B Diaz Jose 2020-9949*/ 
type Poi = {
  key: string;
  location: google.maps.LatLngLiteral;
};

const Mapa = () => {
  const location = useLocation();
  const history = useHistory();
  const query = new URLSearchParams(location.search);

  const lat = parseFloat(query.get('lat') || '0');
  const lng = parseFloat(query.get('lng') || '0');
  const nombre = query.get('nombre') || '';
  const apellido = query.get('apellido') || '';

  const locations: Poi[] = [
    { key: 'usuario', location: { lat, lng } }
  ];

  const [selected, setSelected] = useState<string | null>(null);

  return (
    <APIProvider apiKey={'AIzaSyBrOLA2m4q9smeyGW0jSAyfliSKrGHwx8A'}>
      <div style={{ height: '100vh', width: '100%' }}>
        <h2>{nombre} {apellido}</h2>
        <Map
          defaultZoom={15}
          defaultCenter={{ lat, lng }}
          style={{ width: '100%', height: '90%' }}
          mapId="93f729e0d5a16c74f6bd433f"
          onCameraChanged={(ev: MapCameraChangedEvent) =>
            console.log('camera changed:', ev.detail.center, 'zoom:', ev.detail.zoom)
          }
        >
          {locations.map((poi) => (
            <AdvancedMarker
              key={poi.key}
              position={poi.location}
              onClick={() => setSelected(poi.key)}
            >
              <Pin background="#fb2904ff" glyphColor="#000" borderColor="#000" />
            </AdvancedMarker>
          ))}

          {selected && (
            <InfoWindow
                position={locations.find(p => p.key === selected)!.location}
                onCloseClick={() => setSelected(null)}
                >
                <div style={{ backgroundColor: 'white', color: 'black', padding: '2px' }}>
                    <p><strong>Nombre:</strong> {nombre}</p>
                    <p><strong>Apellido:</strong> {apellido}</p>
                    <p><strong>Lat:</strong> {lat}</p>
                    <p><strong>Lng:</strong> {lng}</p>                                                
                </div>
            </InfoWindow>
          )}
        </Map>
        <button onClick={() => history.goBack()}>Volver</button>
      </div>
    </APIProvider>
  );
};

export default Mapa;
