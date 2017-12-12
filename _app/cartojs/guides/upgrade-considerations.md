---
layout: guide
permalink: '/cartojs/guides/upgrade-considerations/'
---

## Upgrade Considerations Guide

This document is intended for existing developers who have used [previous versions](https://cartodb.github.io/full-reference-api/cartojs/docs/#versioning) of CARTO.js.

### About this Guide

This guide describes how the CARTO.js library has changed to support additional functionality. It outlines the basic workflow for creating an application and includes an example of updating an old application using the new library.

**Note**: A full reference library is in the process of being built. As we continue to enhance CARTO.js, supported code will be maintained in [this section](/full-reference-api/cartojs/docs/). At a high-level, the workflow consists of:

 1. Define the client `new carto.Client`
 2. `addLayers`
 3. `addDataviews`
 4. `getLayers`
 5. `getDataviews`
 6. Add dataset as the source `carto.source.dataset`
 7. Add SQL to filter data `carto.source.sql`
 8. `getLayers` (which essentially publishes the app)


- **Map Workflow**: `new carto.Client` is the main entry point for building your application. This enables you to communicate between your app and your CARTO account by using your API Key. This enhancement clearly identifies client requests separate from visualization requests.

- **`createVis`**: The current beta of CARTO.js only includes a JavaScript library, it does not include `creatVis` components to maintain your app. A future enhancement of the library will include functionality for maintaining your core application.

- **`Dataview`**: A Dataview enables you to create different views of data stored in a table. CARTO.js uses `Dataviews` to add interactive widgets for viewing and filtering map data.

- **SQL API Integration**: CARTO.js and direct access to the [SQL API](https://carto.com/docs/carto-engine/sql-api/) to manage datasets vary, depending on the type of class that you define in the client. While you can use `carto.source.dataset` and `carto.source.sql` interchangeably, be mindful of the differences in behavior.:

  - [`carto.source.dataset`](https://cartodb.github.io/full-reference-api/cartojs/docs/#cartosourcedataset) is the basic class used to identify the datasource for layers and dataviews. _It does not filter data_. Alternatively, you can modify JavaScript code using external libraries (such as JQery, Axios, Request, etc.) with the SQL API.

  - [`carto.source.SQL`](https://cartodb.github.io/full-reference-api/cartojs/docs/#cartosourcesql) also identifies the datasource for layers and dataviews and _includes filtering_ functionality. Since widgets not only filter data, they also update styling and initiate analysis, this advanced class maintains an independent SQL source for `Dataviews` with CARTO.js, which has a dependency on the [Maps API](https://carto.com/docs/carto-engine/maps-api/).

## Upgrading an Existing Application

Suppose you have an app that was created with an earlier version of CARTO.js. This example guides you through the process of updating library components so that the legacy application works with the updated library.

**Note** Since we are still working on the Authentication feature, which is directly related to dataset privacy, datasets must be public when testing the Beta library. A future enhancement will include the ability to work with private data. View the [FAQs](https://cartodb.github.io/full-reference-api/cartojs/support/faq.html) for temporary limitations and known issues.

<!---Writer Note_csobier: TO DO: Will provide an example with multiple layers and an existing CLICK Pop-Up information window. The task is to update the map and add a widget component- that should suffice for this upgrade guide. WAITING FOR EXAMPLE RESOURCE FROM STUART-->

### [Requesting an API Key](https://cartodb.github.io/full-reference-api/cartojs/guides/#api)

{% include shared-content/request_api_key.md %}

<!---Writer Note_csobier: Using shared include files for duplicate content does not work. As per our docs strategy, avoid writing duplicate content across multiple assets and use hyperlinks until using shared content is supported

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

### Conclusion-->
