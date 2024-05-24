import { Map } from "mapbox-gl";

export function getDvrpcExtentButton(map: Map) {

    let zoom = window.innerWidth <= 420 ? 7.3 : 8.42;

    const dvrpcExtent = {
        center: [-75.2273, 40.071],
        zoom: zoom,
        pitch: 0,
        bearing: 0,
    };

    // create custom button elements
    const button = document.createElement("button");
    const icon = document.createElement("img");

    button.type = "button";
    button.title = "Zoom to regional extent";

    button.id = 'extent-btn'
    icon.id = "regional-extent-img";
    icon.alt = "DVRPC Alternative Logo";
    icon.src = "https://www.dvrpc.org/img/banner/new/bug-favicon.png";

    button.classList.add("mapboxgl-ctrl-icon");
    button.classList.add("mapboxgl-ctrl-dvrpc");

    button.setAttribute("aria-label", "Default DVRPC Extent");

    button.onclick = () =>
        map.flyTo({ center: dvrpcExtent.center, zoom: dvrpcExtent.zoom });

    button.appendChild(icon);

    return button;
}