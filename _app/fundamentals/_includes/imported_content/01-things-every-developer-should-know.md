## There are a number of API families

There are some APIs that are REST APIs, while others are less REST oriented. Each API comes with its own full reference that offers documentation for endpoints, examples, and some introductory topics like versioning, handling errors and limits.

**Tip:** If you are starting with CARTO platform, and still planning and designing your custom app, [read the getting started]({{site.baseurl}}/fundamentals/getting-started/) to understand which library, API, service or tool fits your needs. 

### The APIs are HTTP-based (over SSL)

In general methods to retrieve data require a GET request. Methods that submit, change, or destroy data require a POST request. Sometimes a DELETE request is also accepted for methods that destroy data.

API methods that require a particular HTTP method will return an error if not invoked using the correct style. You can check [HTTP Response Codes]({{site.baseurl}}/fundamentals/response-codes) as they are meaningful.

### There are limits

There are limits to how many calls and how long can be made. There are also quota limits.

API usage is limited both by timeout and rate limits, to protect CARTO from abuse. Learn about the [basics of limits]({{site.baseurl}}/fundamentals/limits/), or dig into details browsing limits charts for [rate]({{site.baseurl}}/fundamentals/rate-limiting/) and [timeout]({{}}/fundamentals/timeout-limiting/) limiting.

### Keep in mind the caches

CARTO platform is built over multiple layers of cache, both when rendering and performing queries.

[Caching]({{site.baseurl}}/fundamentals/caches/) allows you to efficiently reuse previously retrieved or computed data, as the data in a cache is stored by CARTO in fast access hardware in combination with specific software to manage this.

### Consider security

