## Geospatial applications

CARTO provides you with everything you need to build web or mobile geospatial applications y adding geospatial capabilities to your development toolset. Geospatial applications range from simple visualizations of a few points on a map to fully-fledged decision-making frameworks. You can find lots of examples of geospatial applications in our gallery.

Not surprisingly, geospatial applications can be broken down into several pieces:

* ETL, i.e. data preparation and upload to a database
* Data analysis
* Data visualization
* App management

The different components of CARTO's architecture are built with the purpose of helping developers cover each of those pieces.

### ETL

Our Import API is the easiest way to get data uploaded to CARTO's PostgreSQL database. Connecting local or remote files, as well as other data sources, is trivial with this API. For more complex scenarios, our SQL API, normally used for data transformation and analysis, can be used too for extra flexibility.

### Data analysis

SQL is a well-known, powerful language that is widely used to manage data in relational databases and more. Our SQL API gives you the opportunity to write SQL queries to be executed on CARTO's PostgreSQL server. Apart from traditional SQL operations, including PostGIS' geospatial ones, SQL is also the entry point to external services like geocoding or routing at CARTO from a developer's perspective.

This way, you can use the power of regular SQL to analyze your data, complement it with data from external sources, and enrich your analysis with data coming from our Data Observatory, all in SQL.

We also provide a Python framework for data scientist interested in using CARTO as part of their analysis workflows.

### Data visualization

A geospatial app will typically end up displaying data at some point. Whether it is raw data, or the result of a tough analysis flow, CARTO's JavaScript SDKs and Mobile SDKs simplifies the lives of developers who want to visualize geospatial information in a slick and interactive way. It is also possible to work with the underlying Maps API directly for even greater flexibility or support from other programming languages.

With these APIs and SDKs, developers have access to the building blocks of any geospatial application from a visualization standpoint: data frames and tiles. Data frames allow you to easily represent data on interactive widgets such as bar charts or time sliders, while tiles will typically be used to construct maps, from the basemap up to the data layers. CARTO supports both raster and vector tiles.

### App management

There is a lot of plumbing needed to make an application work, apart from what is strictly required from a functional standpoint. From security to performance optimization, developing an app is more than meets the eye.

CARTO's APIs use API keys to enforce access control and authorization to the different APIs as well as to actual user data. Our APIs are protected against abuse, which also add an extra security layer to your own apps. Through our APIs, you can also engage in administrative tasks such as user management or database maintenance.

We even provide a Python SDK that makes working with these APIs even easier for Python developers.
