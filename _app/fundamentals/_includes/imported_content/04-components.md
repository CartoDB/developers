## Components

While developing a geospatial application with CARTO platform, you will find yourself interfacing with our APIs most of the time, either directly or through one of our SDKs. Our APIs are the gateway to all the services CARTO platform provides.

**Tip:** You can find which component suits better your needs [browsing the CARTO platform index]({{site.baseurl}}/fundamentals/getting-started/#carto-platform-index).

### Engine

All the SDKs, APIs and the basic services (map rendering and data management) CARTO platform provides are generally referred to as _Engine_. 

Engine is the framework upon which developers implement their geospatial applications with CARTO platform. We ourselves develop geospatial applications using Engine, being Builder the most prominent example. Under the hood Builder consumes Engine like any other app.

### Libraries

Our SDKs provide some degree of abstraction around our APIs. 

Some are generic frameworks that make it easier to develop geospatial applications on a given language, such as [CARTO.js]({{site.baseurl}}/carto-js/), our JavaScript library. 

Others are specifically designed to get the most out of CARTO on a specific field, such as [CARTOFrames]({{site.baseurl}}/cartoframes/), our data science kit for Python.

### APIs

Even though many times you will be using our APIs indirectly, it is still a good idea to have at least a basic understanding of how our APIs work. There is no better way to get an overview of what CARTO has to offer from a development standpoint than taking a look at our APIs.

Our APIs allows you to [upload data]({{site.baseurl}}/import-api/) into CARTO and give you controlled access to that data once it is in our PostgreSQL database. They also [get the tiles]({{site.baseurl}}/maps-api/) your need to build your maps or manage your Builder users. They provide you with a wide set of [SQL operations]({{site.baseurl}}/sql-api/) as well. And much more.

**Warning:** CARTO plaform offers a broad range of purpose APIs, built over different technologies and approaches. Some of them are REST oriented, some others not. So keep this in mind when you plan and design your app.

### Other Tools

Throughout the years, we have developed a few applications that may ease your developer experience while building your geospatial application with CARTO. 

Most of them started as "leapfrog" projects, out of the bucket of hours CARTO employees can spend on their own individual projects. We do our best to keep [these tools]({{site.baseurl}}/tools/) maintained and updated, and provide support to all of them. 

However, they do not necessarily comply with CARTO's development quality procedures and you should only use them in production at your own risk.
