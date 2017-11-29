## Guide

Welcome to the Carto.js internal release documentation. Carto.js is a JavaScript library that enables you to create custom location intelligence applications that leverage the power of the **[CARTO Engine](https://carto.com/pricing/engine/)** ecosystem.

### About this Guide

This guide describes how to create a Leaflet map and display data from CARTO over the map. This demonstrates how Carto.js can be used to

1. Overlay Data from your CARTO Builder Account on any Map.
2. Use Dataviews to Create Widgets.


**Tip:** For more advanced documentation, view the [Full Reference API](/full-reference-api/cartojs/docs/) or browse through some [examples](/full-reference-api/cartojs/examples/). You can also view the [changelogs](/full-reference-api/cartojs/changelog/) or read the [FAQs](/faqs/).

### Requesting an API Key

Carto.js 4.0 requires using an API Key. From your CARTO dashboard, click [Your API keys](https://carto.com/login) from the avatar drop-down menu to view your uniquely generated API Key for managing data with CARTO Engine.


### Importing Datasets
Before you start working on the map, you need to import a couple of datasets. For this guide, we will use CARTO's Data Library, available from *Your datasets* dashboard, to import and connect public datasets to your account.

Alternatively, click the following links to download datasets from a public CARTO account:

* [European countries (ne_adm0_europe)](https://carto.com/dataset/ne_adm0_europe)
* [Populated places (ne_10m_populated_places_simple)](https://carto.com/dataset/ne_10m_populated_places_simple)

Once downloaded, import the datasets to your CARTO account.

### Setting up the Map

By the end of the lesson, you will have generated an HTML file of a Leaflet Map showing CARTO's Voyager basemap and some labels on top.

#### Application Skeleton

For this guide, create an HTML file using your preferred text editor and paste the following code to build the application skeleton:


```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Carto.js Guide</title>

    <!-- Include Leaflet 1.2.0 Library -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.2.0/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.2.0/dist/leaflet.js"></script>

    <!-- Fonts -->
    <link href='https://fonts.googleapis.com/css?family=Open+Sans:300,400,600,700' rel='stylesheet' type='text/css'>

    <!-- Include cartodb.js Library -->
    <script src="https://cdn.rawgit.com/CartoDB/cartodb.js/@4.0.0-alpha.28/carto.js"></script>
    <style>
      * { margin:0; padding:0; }
      html { box-sizing:border-box; height:100%; }
      body { background:#f2f6f9; height:100%; font-family:"Open sans", Helvetica, Arial, sans-serif; }
      #container { display:flex; width:100%; height:100%; }
      #map { flex:1; margin:10px; }
      #widgets { width:300px; margin:10px 10px 10px 0; }
      .widget { background:white; padding:10px; margin-bottom:10px; }
      .widget h1 { font-size:1.2em; }
      .widget-formula .result { font-size:2em; }
    </style>
  </head>
  <body>
    <div id="container">
      <div id="map"></div>
      <div id="widgets">
        <div id="countriesWidget" class="widget">
          <h1>European countries</h1>
          <select class="js-countries" onchange="onCountrySelected">
            <option value="">All</option>
          </select>
        </div>
        <div id="avgPopulationWidget" class="widget widget-formula">
          <h1>Average population</h1>
          <p><span class="js-average-population result">xxx</span> inhabitants</p>
        </div>
      </div>
    </div>
    <script>
      // code will go here!
    </script>
  </body>
</html>
```

The first part of the skeleton loads Leaflet 1.2.0. and Carto.js assumes Leaflet is loaded in `window.L`. The library checks if the version of Leaflet is compatible. If not, it throws an error.

The app skeleton also loads Carto.js, adds some elements, and defines a `script` tag. This is where you will write all the JavaScript code to make the example work.

#### Creating the Leaflet Map
Carto.js apps start from a Leaflet or Google Map. For this guide, let's use a basic [Leaflet](http://leafletjs.com/) map:

```javascript
var map = L.map('map').setView([58.73, 18.55], 4);
```

#### Adding Basemap and Label Layers
You have full control over the map so you can add any layer to to the map. For this guide, let's use [CARTO's Voyager basemap](https://carto.com/location-data-services/basemaps/).

```javascript
// Adding Voyager Basemap
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy;<a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy;<a href="https://carto.com/attribution">CARTO</a>'
}).addTo(map);

// Adding Voyager Labels
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy;<a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>, &copy;<a href="https://carto.com/attribution">CARTO</a>',
  zIndex: 100
}).addTo(map);
```

`L.tileLayer` creates a layer for the basemap and the `zIndex` property defines the basemap labels (that sit on top of the other layers).


### Defining a `carto.Client`

`carto.Client` is the entry point to Carto.js. It handles the communication between your app and your CARTO account, which is defined by your API Key and your username.

```javascript
var client = new carto.Client({
  apiKey: '{API Key}',
  username: '{username}'
});
```

**Warning!** Ensure that you modify any placeholder parameters shown in curly brackets `username: '{username}'` with your own credentials! `username: 'john123'`.

### Displaying Data on the Map

One of the main features of Carto.js is displaying data hosted on your CARTO account as map layers. Let's add a couple of layers to the map.

### Defining Layers

Layers are defined with `carto.layer.Layer` which include the dataset name and some basic styling options with CartoCSS.

```javascript
var europeanCountriesDataset = new carto.source.Dataset('ne_adm0_europe');
var europeanCountriesStyle = new carto.style.CartoCSS(`
  #layer {
    polygon-fill: #162945;
    polygon-opacity: 0.5;
    ::outline {
      line-color: #FFFFFF;
      line-width: 1;
      line-opacity: 0.5;
    }
  }`);
var europeanCountries = new carto.layer.Layer(europeanCountriesDataset, europeanCountriesStyle);
```
The first layer defines a `carto.source.Dataset` object that points to the imported dataset named 'ne_adm0_europe'. To style the layer, define a `carto.style.CartoCSS` object that describes how polygons will be rendered.

```javascript
var populatedPlacesSQL = new carto.source.SQL("SELECT * FROM ne_10m_populated_places_simple WHERE adm0name IN (SELECT admin FROM ne_adm0_europe)");
var populatedPlacesStyle = new carto.style.CartoCSS(`
 #layer {
   marker-width: 7;
   marker-fill: #FF583E;
   marker-fill-opacity: 0.9;
   marker-line-color: #FFFFFF;
   marker-line-width: 0.5;
   marker-line-opacity: 1;
   marker-type: ellipse;
   marker-allow-overlap: false;
 }`);
var populatedPlaces = new carto.layer.Layer(populatedPlacesSQL, populatedPlacesStyle, {
  featureOverColumns: ['name']
});
```

The second layer uses a more complex type of data source for the layer. `carto.source.SQL` provides more flexibility for defining the data that you want to display in a layer. For this guide, we are composing a `SELECT` statement that selects populated cities in Europe. (Optionally, you can change this query at runtime).

#### Adding Layers to the Client

Before you can add layers to the map, the `carto.Client` variable needs to be notified that these layers exist. The client is responsible for grouping layers into a single Leaflet layer.

```javascript
client.addLayers([ europeanCountries, populatedPlaces ]);
```

#### Adding Layers to the Map

Now that the client recognizes these two layers, this single Leaflet layer can be added to the map.

```javascript
client.getLeafletLayer().addTo(map);
```

As a result, your map should display polygons for each European country and red points represent populated cities.

### Setting up Tooltips

Tooltips give map viewers information about the underlying data as they interact with the map by clicking or hovering over data. Carto.js provides a simple mechanism to detect some of these interactions and use the data associated to them. For this guide, let's display a mouse hover tooltip showing the name of a city.

#### Showing the Tooltip when User Mouses Over a City

Layers trigger `featureOver` events when the map viewer is moving the mouse over a feature. The event includes some data about the feature, such as the latitude and longitude, as well as specified column values defined in `featureOverColumns`.

```javascript
var popup = L.popup();
populatedPlaces.on('featureOver', function (featureEvent) {
  popup.setLatLng(featureEvent.latLng);
  popup.setContent(featureEvent.data.name);
  popup.openOn(map);
});
```

In this snippet, we are defining a `L.popup` and listening to the `featureOver` event. When the event is triggered, the pop-up is positioned, populated with the name of the city, and added to the map.


#### Hiding the Tooltip

Similarly, layers trigger `featureOut` events when the map viewer is no longer moving the mouse over a feature. Use this event to hide the pop-up.

```javascript
populatedPlaces.on('featureOut', function (featureEvent) {
  popup.removeFrom(map);
});
```

When `featureOut` is triggered, this code removes the pop-up from the map.

### Creating a Country Selector Widget

This section describes how to get some data from a previously defined data source and display a country selector the map. As a result, selecting a country on the map highlights the country and filters by populated places.

#### Defining a Category Dataview

Dataviews are the mechanism Carto.js uses to access data from a data source (dataset or SQL query) in a particular way (eg: list of categories, result of a formula, etc.). Use the `carto.dataview.Category` dataview to get the names of the European countries in our dataset:

```javascript
var countriesDataview = new carto.dataview.Category(europeanCountriesDataset, 'admin', {
  limit: 100
});
```

This type of dataview expects a data source, the name of the column with the categories, and some other filtering options. By default, results are limited. For this guide, let's specify a limit of 100 categories to make sure all country names are returned.

#### Listening to Data Changes on the Dataview

In order to know when a dataview has new data (eg: right after it has been added to the client or when its source has changed), you should listen to the `dataChanged` event. This event gives you an object with all the categories and some extra information.

```javascript
countriesDataview.on('dataChanged', function (newData) {
  var countryNames = newData.categories.map(function (category) { return category.name; }).sort();
  refreshCountriesWidget(countryNames);
});

var refreshCountriesWidget = function (adminNames) {
  var $widget = document.querySelector('#countriesWidget');
  var $countries = $widget.querySelector('.js-countries');

  $countries.onchange = function (event) {
    var admin = event.target.value;
    highlightCountry(admin);
    filterPopulatedPlacesByCountry(admin);
  };

  // Fill in the list of countries
  adminNames.forEach(function (admin) {
    var option = document.createElement('option');
    option.innerHTML = admin;
    option.value = admin;
    $countries.appendChild(option);
  });
};

var highlightCountry = function (admin) {
  var cartoCSS = `
    #layer {
      polygon-fill: #162945;
      polygon-opacity: 0.5;
      ::outline {
        line-color: #FFFFFF;
        line-width: 1;
        line-opacity: 0.5;
      }
    }
  `;
  if (admin) {
    cartoCSS = `
      ${cartoCSS}
      #layer[admin!='${admin}'] {
        polygon-fill: #CDCDCD;
      }
    `;
  }
  var europeanCountriesStyle = new carto.style.CartoCSS(cartoCSS);
  europeanCountries.setStyle(europeanCountriesStyle);
};

var filterPopulatedPlacesByCountry = function (admin) {
  var query = 'SELECT * FROM ne_10m_populated_places_simple WHERE adm0name IN (SELECT admin FROM ne_adm0_europe)';
  if (admin) {
    query = `SELECT * FROM ne_10m_populated_places_simple WHERE adm0name='${admin}'`;
  }
  populatedPlacesSQL.setQuery(query);
};
```

This snippet generates the list of country names in alphabetical order from the `dataChanged` parameter and uses the `select` function to populate the list.

When a country is selected, two functions are invoked: `highlightCountry` (highlights the selected country by setting a new CartoCSS to the layer) and `filterPopulatedPlacesByCountry` (filters the cities by changing the SQL query).

#### Adding the Dataview to the Client

The dataview needs to be added to the client in order to fetch data from CARTO.

```javascript
client.addDataview(countriesDataview);
```

### Creating a Formula Widget

Now that you have a working country selector, let's add a widget that will display the average max population of the populated places for the selected country (or display all if no country is selected).

#### Defining a Formula Dataview

`carto.dataview.Formula` allows you to execute aggregate functions (count, sum, average, max, min) on a data source:

```javascript
var averagePopulation = new carto.dataview.Formula(populatedPlacesSQL, 'pop_max', {
  operation: carto.operation.AVG
});
```

The `averagePopulation` dataview triggers a `dataChanged` event every time a new average has been calculated.

#### Listening to Data Changes on the Dataview

The `dataChanged` event allows you to get results of the aggregate function and use it in many ways.

```javascript
averagePopulation.on('dataChanged', function (newData) {
  refreshAveragePopulationWidget(newData.result);
});

var refreshAveragePopulationWidget = function (avgPopulation) {
  var $widget = document.querySelector('#avgPopulationWidget');
  var $averagePopulation = $widget.querySelector('.js-average-population');
  $averagePopulation.innerText = Math.floor(avgPopulation);
};
```

This snippet refreshes the averaged population widget every time a new average is available (e.g., when a new country is selected).

#### Adding the dataview to the client

To get a full working dataview, add it to your client:

```javascript
client.addDataview(averagePopulation);
```

### Conclusion
This guide is just an overview of how to use Carto.js to overlay data and create widgets. View the `examples to learn more about the full reference library.
