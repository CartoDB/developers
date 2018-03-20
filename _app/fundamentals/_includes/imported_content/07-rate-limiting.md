## Per User

Rate limiting is on a per-user basis — or more accurately described, per user access. If a method allows for 100 requests per rate limit window, then it allows 100 requests per window per user access, regardless the app (map) accessing to the resources.


## Sliding Time Windows

Rate limits are divided into different time intervals. All endpoints require authentication, so there is no concept of unauthenticated calls and rate limits.


## Caches

Resources accessed by caches don't count in terms of limits. That is, any request that are given by any cache layer is out of limits. You can always know which resources are served through cache looking at the HTTP Headers.


## HTTP Headers and Response Codes

Use the HTTP headers in order to understand where the application is at for a given rate limit, on the method that was just utilized. Note that the HTTP headers are contextual. That is, they indicate the rate limit for the user context. If you have multiple apps (maps) accessing to their resources with the same user, HTTP headers are related to that user.

type 1 - description
type 2 - description
type 3 - description
type 4 - description

When an application exceeds the rate limit for a given API endpoint, the API will return a HTTP 429 “Too Many Requests” response code, and the following error will be returned in the response body:

example of error


## Rate Limits Chart

The API rate limits described in this table refer all endpoints. Note that endpoints not listed in the chart are disabled by default.

|Endpoint   |Resource   |Requests / window  |
|---        |---        |---                |
|           |           |                   |
|           |           |                   |
