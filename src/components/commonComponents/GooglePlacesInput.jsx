import React, { useEffect, useRef } from "react";

const GooglePlacesInput = ({ onPlaceSelect, placeholder, defaultValue = "" }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const loadScript = (url, callback) => {
      const existingScript = document.getElementById("googleMaps");
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = url;
        script.id = "googleMaps";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
        script.onload = () => callback();
      } else {
        callback();
      }
    };    
    
    loadScript(
      `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.APP_VITE_GOOGLE_PLACE_API}&libraries=places`,
      () => {
        if (window.google) {
          const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, {
            types: ["geocode"],
          });

          autocomplete.addListener("place_changed", () => {
            const place = autocomplete.getPlace();
            if (onPlaceSelect) {
              onPlaceSelect(place.formatted_address || place.name);
            }
          });
        }
      }
    );
  }, []);

  return (
    <input
      type="text"
      ref={inputRef}
      placeholder={placeholder}
      defaultValue={defaultValue}
      className="form-input"
    />
  );
};

export default GooglePlacesInput;
