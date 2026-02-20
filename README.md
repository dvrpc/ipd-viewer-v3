# Title VI Compliance Tool v3.0

The Title VI Compliance analysis identifies populations of interest under Title VI using U.S. Census American Community Survey (ACS) five-year estimates data and maps these populations in each of the census tracts in the region. Each population group is an “indicator” in the analysis and includes the following:

<ul>
  <li>Youth</li>
  <li>Older Adults</li>
  <li>Female</li>
  <li>Racial Minority</li>
  <li>Ethnic Minority</li>
  <li>Foreign-Born</li>
  <li>Limited English Proficiency</li>
  <li>Disabled</li>
  <li>Low-Income</li>
</ul>

## Setup

To run this project locally after cloning the repository first install the dependencies

```
- npm install
```

Next, create a .env file and copy the contents of .env_sample. You will need to provide a [mapbox access token ](https://docs.mapbox.com/help/getting-started/access-tokens/) for the MAPBOX_ACCESS_TOKEN variable

Finally, run the project

```
- npm run dev
```

To build the project, use

```
- npm run build
```

The build contents can be accessed in the newly created /dist folder

To preview the build, use

```
- npm run preview
```

## JS Dependencies

Title VI Compliance is primarily created using React, Redux, Vite, Typescript, and Mapbox

- [react (v18.2.0)](https://react.dev/reference/react)
- [@reduxjs/toolkit (v2.2.4)](https://redux-toolkit.js.org/tutorials/quick-start)
- [typescript (v5.2.2)](https://www.typescriptlang.org/docs/)
- [vite (v5.2.0)](https://vite.dev/guide/)
- [mapbox-gl (v3.3.0)](https://docs.mapbox.com/mapbox-gl-js/api/)

## Geospatial Data Dependencies

itle VI Compliance datasets are utilizing hosted feature services on DVRPC AGOL, DVRPC Open Data Portal as well as Vector Tiles from DVRPCs TileServer GL
