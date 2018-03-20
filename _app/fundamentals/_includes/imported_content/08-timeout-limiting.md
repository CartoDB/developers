## Per User

Timeout limiting is on a per-user basis — or more accurately described, per user access. All endpoints require authentication, so there is no concept of unauthenticated calls and rate limits.


## Response Codes

When an application exceeds the timeout limit for a given API endpoint, the API will return a HTTP 429 “Too Many Requests” response code, and the following error will be returned in the response body:

example of error


## Timeout Limits Chart

The API rate limits described in this table refer all endpoints. Note that endpoints not listed in the chart are disabled by default.

|Endpoint   |Resource   |Time               |
|---        |---        |---                |
|           |           |                   |
|           |           |                   |

sdsds