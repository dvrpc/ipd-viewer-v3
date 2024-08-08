export const shouldNotForwardPropsWithKeys =
  <CustomProps>(props: Array<keyof CustomProps>) =>
  (propName: PropertyKey): boolean =>
    !props.map((p) => p.toString()).includes(propName.toString());

export function showMapErrorToast(e: mapboxgl.ErrorEvent & mapboxgl.EventData) {
  // Get the snackbar DIV
  const toastContainer = document.getElementById('map-error-toast');

  if (toastContainer) {
    // let isVisible = toast.checkVisibility({
    //   checkVisibilityCSS: true, // Check CSS visibility property too
    // });

    const url = e.error.url.substring(0, e.error.url.lastIndexOf('/'));
    const toastHTML =
      `<div className="map-error-toast">` +
      `<span id="map-error-toast-close" onclick="this.parentNode.remove(); return false;">&times;</span>` +
      `<span>Failed to load map layer</span>` +
      `<p>Error: ${e.error.message}</p>` +
      `<p>Source: ${url}</p>` +
      `</div>`;

    toastContainer.innerHTML += toastHTML;

    // if (isVisible) {
    //   console.log('hello');
    // }

    // toast.innerHTML = innerContent;
    // // Add the "show" class to DIV
    // toast.className = 'show';
  }
}
