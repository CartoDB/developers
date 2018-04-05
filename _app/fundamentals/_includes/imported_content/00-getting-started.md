## Getting started with CARTO's developer platform

CARTO developer platform offers a comprehensive portfolio of location intelligence services, allowing you to develop, deploy, run, and scale your applications and workloads. The portfolio entails several libraries, APIs, and tools. Below, you'll find tips to help you get up and running on each component area.

If you come from Builder, and thus you've already created some maps with that tool, you'll learn here how to go beyond, even creating your own UI to render and analyze your maps.

- [Build an app with CARTO.js](#build-a-custom-app-with-carto-js)
- [Prototype something with CARTOFrames](#prototype-something-with-carto-frames)
- [Improve your queries with the SQL API](#improve-your-queries-with-the-sql-api)

## Build a custom app with CARTO.js

CARTO.js is the main library to build custom apps rendering raster maps. Use CARTO.js to build location intelligence apps, and bring relevant, even real-time, engaging content to your users. 

### 1. Requesting an API Key

Every component of the CARTO platform requires authentication. From your CARTO account you are able to manage your API Keys according to your needs and the resources you want to use. Read our [getting started documentation](/auth-api/reference/) about our authentication system if you're new.

### 2. Host your data on a CARTO account

Open up your CARTO account to start hosting your data. You can upload your own datasets, or importing them from CARTO's Data Library. Read our [getting started documentation](/carto-js/guides/quickstart/) if you're new, and dig into [advanced features](/carto-js/reference/) to learn how to use specific API objects.

### 3. Setting up the Map

You can choose between Leaflet or Google Maps map as the basis to display your data. Browse our [examples](/carto-js/examples/) both for Leaflet and Google Maps and learn tips for customization in there.

## Prototype something with CARTOFrames

CARTOframes is a Python package for interacting with CARTO that’s built specifically with data scientists in mind. CARTOframes allows data scientists to extract the power of CARTO without leaving their Python environment.

CARTOframes give the ability to communicate reproducible analysis while providing the ability to gain from CARTO’s services like hosted, dynamic or static maps and Data Observatory augmentation.

### 1. Installing CARTOframes

It's really easy to start installing it via `pip`. CARTOframes is continuously tested on Python versions 2.7, 3.5, and 3.6. It is recommended to use CARTOFrames in Jupyter Notebooks.

### 2. Get and update data

Once you have some data on your CARTO account, you can get a table from there, make changes in pandas, and sync updates with CARTO. For any table in your CARTO account (or any SQL query), read it into a pandas DataFrame. This allows you to pull your CARTO dataset or query into the Python environment for analysis outside CARTO.


### 3. Improve your maps 

Embed a CARTO map in a Jupyter notebook, styling it using the powe of TurboCARTO and CARTOColors [tools](/tools/). Create interactive or static maps. If the map is interactive, you get an interactive map like you would see in Builder. For a static map, you get a map returned as a matplotlib image.


### 4. Interact with the Data Observatory

Search the Data Observatory for measures of interest and then get an augmented version of that dataset with the new measures.


## Improve your queries with the SQL API

## Questions