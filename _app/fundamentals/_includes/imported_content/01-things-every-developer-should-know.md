## There are a number of API families

There are some APIs that are REST APIs, while others are less REST oriented.

## The APIs are HTTP-based

In general methods to retrieve data require a GET request. Methods that submit, change, or destroy data require a POST request. Sometimes a DELETE request is also accepted for methods that destroy data.

API methods that require a particular HTTP method will return an error if not invoked using the correct style. You can check [HTTP Response Codes]({{site.baseurl}}/fundamentals/response-codes) as they are meaningful.

## There are limits to how many calls and how long can be made

API usage is [limited]() both by timeout and rate limits, to protect CARTO from abuse.
