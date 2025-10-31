import React, { useMemo, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap } from '@vis.gl/react-google-maps';
import { Place } from '../types';

interface MapComponentProps {
    places: Place[];
    hoveredPlaceIndex: number | null;
    onMarkerHover: (index: number | null) => void;
}

// It's recommended to store your API key in environment variables
const MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

const MapController = ({ places }: { places: Place[] }) => {
  const map = useMap();
  const firstLoad = useRef(true);

  useEffect(() => {
    // FIX: Use window.google to fix "Cannot find name 'google'" error. This can happen
    // when Google Maps API types are not available in the global scope for TypeScript.
    const google = (window as any).google;
    if (!map || places.length === 0 || !google) return;

    if (places.length === 1) {
      map.setCenter({ lat: places[0].latitude, lng: places[0].longitude });
      map.setZoom(14);
      return;
    }

    const bounds = new google.maps.LatLngBounds();
    places.forEach(place => {
      bounds.extend({ lat: place.latitude, lng: place.longitude });
    });
    map.fitBounds(bounds, 100); // 100 is padding in pixels
    firstLoad.current = false;

  }, [map, places]);

  return null;
}


export const MapComponent: React.FC<MapComponentProps> = ({ places, hoveredPlaceIndex, onMarkerHover }) => {
    if (!MAPS_API_KEY) {
        return (
            <div className="w-full h-full bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700">
                <p className="text-slate-400 text-center p-4">Google Maps APIキーが設定されていません。<br/>マップ機能を利用できません。</p>
            </div>
        );
    }
    
    const centerPosition = useMemo(() => {
        if (places.length === 0) {
            return { lat: 35.6895, lng: 139.6917 }; // Default to Tokyo
        }
        const totalLat = places.reduce((sum, place) => sum + place.latitude, 0);
        const totalLng = places.reduce((sum, place) => sum + place.longitude, 0);
        return { lat: totalLat / places.length, lng: totalLng / places.length };
    }, [places]);

    return (
        <div className="w-full h-full rounded-2xl overflow-hidden border border-slate-700 shadow-lg">
            <APIProvider apiKey={MAPS_API_KEY}>
                <Map
                    center={centerPosition}
                    defaultZoom={12}
                    gestureHandling={'greedy'}
                    disableDefaultUI={true}
                    mapId={'a2f3f8d1e3e5e4d1'} // A custom map ID for styling
                    className="w-full h-full"
                >
                    {places.map((place, index) => (
                        <AdvancedMarker
                            key={index}
                            position={{ lat: place.latitude, lng: place.longitude }}
                            title={place.name}
                        >
                            <div 
                                onMouseEnter={() => onMarkerHover(index)}
                                onMouseLeave={() => onMarkerHover(null)}
                                className="transform transition-transform duration-200 cursor-pointer"
                                style={{ transform: hoveredPlaceIndex === index ? 'scale(1.5)' : 'scale(1)', zIndex: hoveredPlaceIndex === index ? 10 : 1 }}
                            >
                                <Pin 
                                    background={hoveredPlaceIndex === index ? '#0ea5e9' : '#1e293b'}
                                    borderColor={hoveredPlaceIndex === index ? '#67e8f9' : '#475569'}
                                    glyphColor={hoveredPlaceIndex === index ? '#ffffff' : '#94a3b8'}
                                >
                                    <span className="font-bold text-white text-sm">{index + 1}</span>
                                </Pin>
                            </div>
                        </AdvancedMarker>
                    ))}
                    <MapController places={places} />
                </Map>
            </APIProvider>
        </div>
    );
};
