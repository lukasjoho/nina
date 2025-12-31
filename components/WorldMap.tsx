'use client'

import { useState } from 'react'
import Map, { Marker, Popup } from 'react-map-gl/mapbox'
import 'mapbox-gl/dist/mapbox-gl.css'

interface Location {
  id: string
  name: string
  coordinates: [number, number]
  type: 'past' | 'upcoming'
}

const locations: Location[] = [
  // Past performances
  { id: 'ibiza', name: 'Ibiza', coordinates: [1.4328, 38.9067], type: 'past' },
  { id: 'sylt', name: 'Sylt', coordinates: [8.2972, 54.9072], type: 'past' },
  { id: 'nyc', name: 'New York City', coordinates: [-74.0060, 40.7128], type: 'past' },
  { id: 'rio', name: 'Rio de Janeiro', coordinates: [-43.1729, -22.9068], type: 'past' },
  { id: 'vegas', name: 'Las Vegas', coordinates: [-115.1728, 36.1147], type: 'past' },
  { id: 'hamburg', name: 'Hamburg', coordinates: [9.9937, 53.5511], type: 'past' },
  { id: 'bangkok', name: 'Bangkok', coordinates: [100.5018, 13.7563], type: 'past' },
  // Upcoming performances
  { id: 'boston', name: 'Boston', coordinates: [-71.0589, 42.3601], type: 'upcoming' },
  { id: 'munich', name: 'München', coordinates: [11.5820, 48.1351], type: 'upcoming' },
  { id: 'london', name: 'London', coordinates: [-0.1278, 51.5074], type: 'upcoming' },
  { id: 'stockholm', name: 'Stockholm', coordinates: [18.0686, 59.3293], type: 'upcoming' },
]

export default function WorldMap() {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN

  if (!mapboxToken) {
    return (
      <div className="map-container">
        <div className="map-error">
          <p>Mapbox Token nicht gefunden. Bitte NEXT_PUBLIC_MAPBOX_TOKEN in der .env-Datei setzen.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="map-container">
      <h2 className="section-title mega-title">Wo ich schon aufgelegt habe</h2>
      <div className="map-legend">
        <div className="legend-item">
          <span className="legend-marker past"></span>
          <span>Vergangene Auftritte</span>
        </div>
        <div className="legend-item">
          <span className="legend-marker upcoming"></span>
          <span>Upcoming Acts</span>
        </div>
      </div>
      <Map
        mapboxAccessToken={mapboxToken}
        initialViewState={{
          longitude: 10.0,
          latitude: 50.0,
          zoom: 2.5,
        }}
        style={{ width: '100%', height: '600px', borderRadius: '15px' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
      >
        {locations.map((location) => (
          <Marker
            key={location.id}
            longitude={location.coordinates[0]}
            latitude={location.coordinates[1]}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation()
              setSelectedLocation(location)
            }}
          >
            <div
              className={`map-marker ${location.type}`}
              style={{
                cursor: 'pointer',
                filter: location.type === 'upcoming' 
                  ? 'drop-shadow(0 0 10px rgba(255, 0, 255, 0.8))' 
                  : 'drop-shadow(0 0 10px rgba(0, 255, 255, 0.8))',
              }}
            >
              {location.type === 'upcoming' ? '⭐' : '🎵'}
            </div>
          </Marker>
        ))}

        {selectedLocation && (
          <Popup
            longitude={selectedLocation.coordinates[0]}
            latitude={selectedLocation.coordinates[1]}
            anchor="bottom"
            onClose={() => setSelectedLocation(null)}
            closeButton={true}
            closeOnClick={false}
            className="map-popup"
          >
            <div className="popup-content">
              <h3>{selectedLocation.name}</h3>
              <p className={selectedLocation.type === 'upcoming' ? 'upcoming-text' : 'past-text'}>
                {selectedLocation.type === 'upcoming' 
                  ? '⭐ Upcoming Act' 
                  : '🎵 Bereits aufgelegt'}
              </p>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  )
}

