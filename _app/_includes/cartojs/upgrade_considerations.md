## Upgrade Considerations Guide
(<!---USE THIS TEMPLATE FOR NEW GUIDES-->)

This document is intended for existing developers who have used [previous versions](https://cartodb.github.io/full-reference-api/cartojs/docs/#versioning) of CARTO.js.

### About this Guide

This guide describes how the CARTO.js library has changed to support additional functionality.

- **Full Reference Library**: A reference library is in the process of being built. As we continue to enhance CARTO.js, supported code will be maintained in [this section](/full-reference-api/cartojs/docs/).

- **Map Layers**: `carto.Client` replaces `getLayers` to communicate between your app and your CARTO account. It is no longer required to request arrays of layers for the map. This enhancement clearly identifies client requests separate from visualization requests.

- **`createVis`**: `creatVis` is no longer required as part of the map request. Visualization features inside of the map are now exclusively executed through the external map source (Leaflet or Google Maps) and require defined parameters for `carto.source` and `carto.style`. This allows the fundamental features of the map to be controlled by third-party plug-ins.

- **`Dataview`**: A Dataview enables you to create different views of data stored in a table. CARTO.js uses `Dataviews` to add interactive widgets for viewing and filtering map data.

- **SQL Queries**: Unlike CARTO Builder, SQL queries do not execute on the client-side when using CARTO.js. This is intentional by design, as to maintain an independent source for the `Dataview`, which is dependent on a connection with the [Maps API](https://carto.com/docs/carto-engine/maps-api/). Separate SQL queries are used to filter the visualization.

**Tip:** As an alternative, you can use modify JavaScript code using external libraries (such as JQery, Axios, Request, etc.) with the [SQL API](https://carto.com/docs/carto-engine/sql-api/), or use `Dataviews' to query SQL requests.

### Requesting an API Key

{% include shared-content/request_api_key.md %}

### Importing Datasets

### Setting up the Map

#### Application Skeleton

#### Creating the Leaflet Map

#### Adding Basemap and Label Layers

### Defining a `carto.Client`

### Displaying Data on the Map

### Defining Layers

#### Adding Layers to the Client

#### Adding Layers to the Map

### Setting up Tooltips

Show/Hide map layers via Leaflet.
Show/Hide Pop-Up Information windows (tooltips) via LeafLet

### Creating a Widget

Creating a widget consists of several steps:

1. Define the type of widget.
2. Listen to changes on the `Dataview`.
3. Add `Dataview` to the Client.

### Conclusion

