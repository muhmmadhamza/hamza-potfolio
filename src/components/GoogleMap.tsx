import React, { useMemo } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle: React.CSSProperties = {
  width: "100%",
  height: "400px",
};

const MyGoogleMap: React.FC = () => {
  const center = useMemo<google.maps.LatLngLiteral>(
    () => ({
      lat: 31.5204,
      lng: 74.3587,
    }),
    []
  );

  const options = useMemo<google.maps.MapOptions>(
    () => ({
      mapTypeControl: false,   // ❌ Remove Map/Satellite button
      streetViewControl: false, // (optional) remove pegman
      fullscreenControl: false, // (optional) remove fullscreen
    }),
    []
  );

  return (
<div className="rounded-full">
      <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        options={options}
      >
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
</div>
  );
};

export default MyGoogleMap;
