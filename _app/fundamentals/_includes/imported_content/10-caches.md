## The importance of Cache

In computing, a cache is a high-speed data storage layer which stores data, typically a set of data, so that future requests for that data are served up faster than by accessing the original location.

Caching allows you to efficiently reuse previously retrieved or computed data, as the data in a cache is stored by CARTO in fast access hardware in combination with specific software to manage this.

CARTO platform is built over multiple layers of cache, both when rendering and performing queries.

## HTTP Headers

To understand whether a resource is served through cache you can dig into the HTTP Headers. They display the following attributes to inform about the cache status and its provider.

