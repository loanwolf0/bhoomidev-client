import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

export default function RouteMap({
    routePoints = [],
    routeName = "",
    onBack,
    backButtonText = "Back",
    backButtonUrl = '',
    mapOptions = {},
    markerOptions = {},
    showRouteInfo = true,
    loading = false,
    loader = 'Loading ...'
}) {
    const mapRef = useRef(null);
    const directionsRendererRef = useRef(null);
    const [scriptLoaded, setScriptLoaded] = useState(false);

    const loadGoogleMapsScript = () => {
        return new Promise((resolve, reject) => {
            if (window.google?.maps) return resolve();

            const existing = document.getElementById("googleMapsScript");
            if (existing) {
                existing.addEventListener("load", resolve);
                existing.addEventListener("error", reject);
                return;
            }

            const script = document.createElement("script");
            script.id = "googleMapsScript";
            script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyDvmsy4FajxPnshcoQ4IT51ZBVOKo35tv0&libraries=places`;
            script.async = true;
            script.defer = true;
            script.onload = resolve;
            script.onerror = reject;
            document.body.appendChild(script);
        });
    };

    useEffect(() => {
        loadGoogleMapsScript()
            .then(() => setScriptLoaded(true))
            .catch((err) => console.error("Failed to load Google Maps:", err));
    }, []);

    useEffect(() => {
        if (!scriptLoaded || !window.google?.maps || routePoints.length === 0) return;

        const google = window.google.maps;
        const map = new google.Map(mapRef.current, {
            zoom: 14,
            center: new google.LatLng(routePoints[0].lat, routePoints[0].lng),
            mapTypeId: google.MapTypeId.ROADMAP,
            ...mapOptions,
        });

        const directionsService = new google.DirectionsService();
        const directionsRenderer = new google.DirectionsRenderer({
            suppressMarkers: true,
            map,
            polylineOptions: {
                strokeColor: "#FF0000",
                strokeOpacity: 0.8,
                strokeWeight: 6,
            },
        });

        directionsRendererRef.current = directionsRenderer;

        // Place Markers
        routePoints.forEach((point, index) => {
            const marker = new google.Marker({
                position: { lat: point.lat, lng: point.lng },
                map,
                label: `${index + 1}`,
                icon: {
                    url: "/images/pickup_point.png",
                    labelOrigin: new google.Point(20, 50),
                    ...(markerOptions && markerOptions.icon ? markerOptions.icon : {})
                },
                ...markerOptions,
            });

            const infoWindow = new google.InfoWindow({
                content: `<div class="map-info-window">
                            <strong>${index + 1}: ${point.label}</strong>
                            <p>${point.address}</p>
                          </div>`,
            });

            marker.addListener("click", () => {
                infoWindow.open(map, marker);
            });
        });

        // Draw Route if more than one point
        if (routePoints.length > 1) {
            const origin = routePoints[0];
            const destination = routePoints[routePoints.length - 1];
            const waypoints = routePoints.slice(1, -1).map((p) => ({
                location: { lat: p.lat, lng: p.lng },
                stopover: true,
            }));

            directionsService.route(
                {
                    origin: { lat: origin.lat, lng: origin.lng },
                    destination: { lat: destination.lat, lng: destination.lng },
                    waypoints,
                    optimizeWaypoints: false,
                    travelMode: google.TravelMode.DRIVING,
                },
                (result, status) => {
                    if (status === "OK") {
                        directionsRenderer.setDirections(result);
                    } else {
                        console.error("Could not fetch directions: " + status);
                    }
                }
            );
        }

        return () => {
            directionsRenderer.setMap(null);
        };
    }, [scriptLoaded, routePoints]);

    const handleBackClick = () => {
        if (onBack) onBack();
        else if (backButtonUrl) window.location.href = backButtonUrl;
    };

    return (
        <div className="bg-section">
            {loading ? (
                <div className="map-loader">
                    {typeof loader === "string" ? (
                        <p>{loader}</p>
                    ) : (
                        loader // If a React element is passed as loader
                    )}
                </div>
            ) : (
                <>
                    {showRouteInfo && (
                        <div className="header-section">
                            <div className="route-title">
                                <span className="route-label">Route Name : </span>
                                <span className="route-name">{routeName}</span>
                            </div>
                            {(onBack || backButtonUrl) && (
                                <button className="sc-btn-sm sc-btn--secondary" onClick={handleBackClick}>
                                    {backButtonText}
                                </button>
                            )}
                        </div>
                    )}

                    <div className="map-wrapper">
                        <div ref={mapRef} className="map-canvas"/>
                    </div>
                </>
            )}
        </div>
    );

}

RouteMap.propTypes = {
    routePoints: PropTypes.arrayOf(
        PropTypes.shape({
            lat: PropTypes.number.isRequired,
            lng: PropTypes.number.isRequired,
            label: PropTypes.string.isRequired,
            address: PropTypes.string.isRequired,
            drop_index: PropTypes.number,
        })
    ).isRequired,
    routeName: PropTypes.string,
    onBack: PropTypes.func,
    backButtonText: PropTypes.string,
    backButtonUrl: PropTypes.string,
    mapOptions: PropTypes.object,
    markerOptions: PropTypes.object,
    showRouteInfo: PropTypes.bool,
};

