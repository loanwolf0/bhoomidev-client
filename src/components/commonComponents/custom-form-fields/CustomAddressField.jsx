import React, { useEffect, useRef } from "react";
import { Controller } from "react-hook-form";
import CustomInput from "../custom-tags/CustomInput";

const CustomAddressField = ({
  name,
  control,
  rules = {},
  defaultValue = "",
  placeholder = "",
  className = "",
  onChange,
  onBlur,
  disabled,
  googleMapsApiKey = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyDvmsy4FajxPnshcoQ4IT51ZBVOKo35tv0&libraries=places', // ✅ Use this prop instead of hardcoding
}) => {
  const inputRef = useRef(null);
  const autocompleteRef = useRef(null);

  useEffect(() => {
    if (!googleMapsApiKey) {
      console.error("Missing Google Maps API key.");
      return;
    }

    const loadScript = (url, callback) => {
      const existingScript = document.getElementById("googleMaps");
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = url;
        script.id = "googleMaps";
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
        script.onload = callback;
      } else if (typeof callback === "function") {
        callback();
      }
    };

    loadScript(
      // `https://maps.googleapis.com/maps/api/js?key=${googleMapsApiKey}&libraries=places`,
      'https://maps.googleapis.com/maps/api/js?key=AIzaSyDvmsy4FajxPnshcoQ4IT51ZBVOKo35tv0&libraries=places',
      () => {
        if (window.google && inputRef.current) {
          autocompleteRef.current = new window.google.maps.places.Autocomplete(
            inputRef.current,
            {
              types: ["geocode"],
              fields: ["formatted_address", "geometry"],
            }
          );

          autocompleteRef.current.addListener("place_changed", () => {
            const place = autocompleteRef.current.getPlace();
            if (place.geometry) {
              const address = place.formatted_address || "";
              const location = {
                address,
                latitude: place.geometry.location.lat(),
                longitude: place.geometry.location.lng(),
              };
              typeof onChange === "function" && onChange(location);
            }
          });
        }
      }
    );

    return () => {
      if (autocompleteRef.current) {
        window.google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [googleMapsApiKey]);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      rules={rules}
      render={({ field }) => (
        <CustomInput
          type="text"
          className={className}
          name={field.name}
          value={
            typeof field.value === "object"
              ? field.value.address || ""
              : field.value || ""
          }
          placeholder={placeholder}
          disabled={field.disabled || disabled}
          onChange={(value) => {
            field.onChange(value);
            typeof onChange === "function" && onChange(value);
          }}
          onBlur={(value) => {
            field.onBlur();
            typeof onBlur === "function" && onBlur(value);
          }}
          getInputRef={(ref) => {
            inputRef.current = ref;
            if (typeof field.ref === "function") field.ref(ref);
          }}
        />
      )}
    />
  );
};

export default CustomAddressField;
