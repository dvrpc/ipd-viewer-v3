export const shouldNotForwardPropsWithKeys =
  <CustomProps>(props: Array<keyof CustomProps>) =>
  (propName: PropertyKey): boolean =>
    !props.map((p) => p.toString()).includes(propName.toString());

export function showMapErrorToast(e: mapboxgl.ErrorEvent & mapboxgl.EventData) {
  const toastContainer = document.getElementById('map-error-toast-container');

  if (toastContainer) {
    let url = '';
    let unparsedUrl = '';
    // @ts-expect-error: Unreachable code error
    if (e.error.url) {
      // @ts-expect-error: Unreachable code error
      unparsedUrl = e.error.url;
    } else {
      if (e.source?.data) {
        unparsedUrl = e.source.data;
      }
    }

    const errorMessage = e.error.message.split('http')[0];

    url = unparsedUrl.substring(0, unparsedUrl.lastIndexOf('/'));

    const toast = document.createElement('div');
    const toastHTML =
      `<div class="map-error-toast">` +
      `<span class="map-error-toast-close" onclick="this.parentNode.remove(); return false;">&times;</span>` +
      `<p>Failed to load map layer</p>` +
      `<p><span>Error: ${errorMessage}</span><br/>` +
      `<spanp>Source: ${url ? url : 'No URL found'}</span><br/>` +
      `<span>Layer: ${e.sourceId}</span></p>` +
      `</div>`;

    toast.innerHTML = toastHTML;
    toastContainer.appendChild(toast);
  }
}

export function numberWithCommas(x: number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function titleCase(str: string) {
  var splitStr = str.toLowerCase().split(' ');
  for (var i = 0; i < splitStr.length; i++) {
    // You do not need to check if i is larger than splitStr length, as your for does that for you
    // Assign it back to the array
    splitStr[i] = splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
  }
  // Directly return the joined string
  return splitStr.join(' ');
}
