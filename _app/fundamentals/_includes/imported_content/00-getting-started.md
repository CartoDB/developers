## Getting started with the CARTO platform

CARTO provides you with everything you need to build web or mobile geospatial applications by adding geospatial capabilities to your development toolset. Geospatial applications range from simple visualizations of a few points on a map to fully-fledged decision-making frameworks. You can find lots of examples of geospatial applications in [our gallery](https://carto.com/gallery).

Below, you’ll find tips to help you get up and running according to different needs and scenarios. You can also learn about the nature of the [CARTO platform's components]({{site.baseurl}}/fundamentals/components/), if you want to understand them better.

### The CARTO platform decision table

|If you need to...|Consider using these APIs directly|or via these SDKs|
|---|---|---|
|Prepare and upload your data to CARTO|[Import API]({{site.baseurl}}/import-api/guides/quickstart/), [SQL API]({{site.baseurl}}/sql-api/)|[CARTOFrames]({{site.baseurl}}/carto-frames/), [Python SDK]({{site.baseurl}}/python-sdk/guides/import_api/)|
|Analyze your data|[SQL API]({{site.baseurl}}/sql-api/)|[CARTOFrames]({{site.baseurl}}/carto-frames/), [Python SDK]({{site.baseurl}}/python-sdk/)|
|Visualize your data|[Maps API]({{site.baseurl}}/maps-api/)|[CARTO.js]({{site.baseurl}}/carto-js/), [CARTOFrames]({{site.baseurl}}/carto-frames/)|
|Visualize your data with animations|[Maps API]({{site.baseurl}}/maps-api/)|[CARTO.js]({{site.baseurl}}/carto-js/), [Torque.js]({{site.baseurl}}/torque-js/)|
|Build a mobile app|[Maps API]({{site.baseurl}}/maps-api/), [SQL API]({{site.baseurl}}/sql-api/)|[Mobile SDK]({{site.baseurl}}/mobile-sdk/)|
|Manage your own infrastructure|[SQL API]({{site.baseurl}}/sql-api/), [Import API]({{site.baseurl}}/import-api/)|[On-premise]({{site.baseurl}}/on-premise/)|
|Enrich your data|[Data Observatory]({{site.baseurl}}/data-observatory/), [SQL API]({{site.baseurl}}/sql-api/), [Data Services API]({{site.baseurl}}/data-services-api/)|[CARTOFrames]({{site.baseurl}}/carto-frames/), [Python SDK]({{site.baseurl}}/python-sdk/)|

**Note:** The [Auth API]({{site.baseurl}}/auth-api/) is a fundamental component regardless of your needs. Learn the [basics about authorization]({{site.baseurl}}/fundamentals/authorization/) to understand how it works in the context of the CARTO platform.


### Platform details

The different components of the CARTO platform are built with the purpose of helping developers cover each of their Location Intelligence app's needs.

#### ETL

Our [Import API]({{site.baseurl}}/import-api/) is the easiest way to get data uploaded to CARTO's PostgreSQL database. Connecting [local]({{site.baseurl}}/import-api/guides/standard-tables/) or [remote]({{site.baseurl}}/import-api/guides/sync-tables/) files, as well as other data sources, is trivial with this API. For more complex scenarios, our [SQL API]({{site.baseurl}}/sql-api/), normally used for data transformation and analysis, can be used instead for extra flexibility.

Other interesting, higher-level ways of uploading data to CARTO include using [CARTOFrames]({{site.baseurl}}/carto-frames/), our [Python SDK]({{site.baseurl}}/python-sdk/guides/import_api/) or our [database connectors]({{site.baseurl}}/import-api/guides/database-connectors/).

#### Data analysis

SQL is a well-known, powerful language that is widely used to manage data in relational databases and more. Our [SQL API]({{site.baseurl}}/sql-api/) gives you the opportunity to write SQL queries to be executed on CARTO's PostgreSQL server. Apart from traditional SQL operations, including [PostGIS' geospatial ones](https://postgis.net/docs/reference.html), SQL is also the [entry point to external services like geocoding or routing]({{site.baseurl}}/data-services-api/guides/overview/) within CARTO from a developer's perspective.

This way, you can use the power of regular SQL to analyze your data, complement it with data from external sources, and enrich your analysis with data coming from our [Data Observatory]({{site.baseurl}}/data-observatory/), all in SQL.

We also provide a [Python framework for data scientists]({{site.baseurl}}/carto-frames/) interested in using CARTO as part of their analysis workflows.

#### Data visualization

A geospatial app will typically end up displaying data on a map at some point. Whether it is raw data or the result of a complex analysis flow, CARTO's client-side SDKs &mdash; [CARTO.js]({{site.baseurl}}/carto-js/) and the [Mobile SDK]({{site.baseurl}}/mobile-sdk/) &mdash; simplify the lives of developers who want to visualize geospatial information in a slick and interactive way. It is also possible to work with the underlying [Maps API]({{site.baseurl}}/maps-api/) directly for even greater flexibility or support from other programming languages.

With these APIs and SDKs, developers have access to the building blocks of any geospatial application from a visualization standpoint: dataviews and tiles. Dataviews allow you to easily represent data on interactive filter widgets such as bar charts or time sliders, while tiles will typically be used to construct maps, from the basemap up to the data layers. CARTO supports both [raster and vector tiles]({{site.baseurl}}/maps-api/guides/anonymous-maps/#map-tile-rendering).

The underlying data behind a visualization can also be retrieved as JSON and other formats directly via the [SQL API]({{site.baseurl}}/sql-api/), to power custom non-map visualizations like tables, charts, and graphs using the wide ecosystem of third-party charting libraries written for that purpose.

#### App management

There is a lot of plumbing needed to make an application work, apart from what is strictly required from a functional standpoint. From security to performance optimization, developing an app is more than meets the eye.

CARTO's APIs use [API keys]({{site.baseurl}}/auth-api/) to enforce access control and authorization to the different APIs as well as to actual user data. Our APIs are [protected against abuse]({{site.baseurl}}/fundamentals/limits/), which also adds an extra layer of security to your own apps. Through our APIs, you can also engage in administrative tasks such as user management or database maintenance.

We even provide a [Python SDK]({{site.baseurl}}/python-sdk/) that makes working with these APIs even easier for Python developers.
