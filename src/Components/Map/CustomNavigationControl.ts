import { Control, IControl, Map } from 'mapbox-gl';

export class CustomNavigationControl implements IControl {
    onRemove(map: Map): void {
        throw new Error('Method not implemented.');
    }
    getDefaultPosition?: () => string;

    onAdd(map: Map): HTMLElement {
        const button = document.createElement('button');
        const icon = document.createElement('img');

        button.type = 'button';
        button.title = 'Zoom to regional extent';

        icon.id = 'regional-extent-img';
        icon.alt = 'DVRPC Alternative Logo';
        icon.src = 'https://www.dvrpc.org/img/banner/new/bug-favicon.png';

        button.classList.add('mapboxgl-ctrl-icon');
        button.classList.add('mapboxgl-ctrl-dvrpc');

        button.setAttribute('aria-label', 'Default DVRPC Extent');

        button.onclick = () =>
            map.fitBounds([
                [-76.09405517578125, 39.49211914385648],
                [-74.32525634765625, 40.614734298694216]
            ]);

        button.appendChild(icon);

        return button;
    }
}
