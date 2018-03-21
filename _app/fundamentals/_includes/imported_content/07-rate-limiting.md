## Per User and endpoint

Rate limiting is on a per-user basis (or more accurately described, per user access) and by endpoint. For example, suppose you have 2 different apps (with 2 different maps) and both call to the same endpoint that allows 100 requests per second. Both apps/maps "share" 100 requests per second regardless the map calling to this endpoint.


## How it works

We are using the [generic cell rate algorithm](https://en.wikipedia.org/wiki/Generic_cell_rate_algorithm), a [leaky bucket](https://en.wikipedia.org/wiki/Leaky_bucket) algorithm type.

The main keys to keep in mind about this algorithm and our implementation are:
- We allows a request every a certain time period 
```
If an endpoint has a limit of 5 quests per second:
- you wil have a request available every 200ms 
- if you spend all the avalable requests you will need to wait 200ms to have another available request, no 1s
```
- Most of the endpoints works by second 
```
If an endpoint has a limit of 5 quests per second, after a second without requests, you will have at least 5 avalable requests
```
- Most of the endpoints allow an initial burst equal to the number of requests per second 
```
If an endpoint has a limit of 5 quests per second, initially you will have 5 avalable requests 
```

## Caches

Resources accessed by caches don't count in terms of limits. That is, any request that are given by any cache layer is out of limits. You can always know which resources are served through cache looking at the `X-Cache` HTTP Header.


## HTTP Headers and Response Codes

Use the HTTP headers in order to understand where the application is at for a given rate limit, on the method that was just utilized. Note that the HTTP headers are contextual. That is, they indicate the rate limit for the user context. If you have multiple apps (maps) accessing to their resources with the same user, HTTP headers are related to that user.

- **Carto-Rate-Limit-Limit**: total allowed requests 
- **Carto-Rate-Limit-Remaining**: remaining requests
- **Retry-After**: seconds until next avalible request (returns `-1` if the current request is allowed)
- **Carto-Rate-Limit-Reset**: seconds until the limit will reset to its maximum capacity

When an application exceeds the rate limit for a given API endpoint, the API will return a HTTP `429 Too Many Requests` error.


## Rate Limits Chart

The API rate limits described in this table refer all endpoints. Note that endpoints not listed in the chart are disabled by default.

### Maps API 

#### Enterprise plans

- GET  /api/v1/map
- POST /api/v1/map

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|10  |1  |10  |

-------------------------------------------------------

- GET  /api/v1/map/static/center/{token}/{z}/{lat}/{lng}/{width}/{height}.{format}
- GET  /api/v1/map/static/bbox/{token}/{west},{south},{east},{north}/{width}/{height}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/static/named/{template_id}/{width}/{height}.{format}            

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|10  |1  |10  |

-------------------------------------------------------

- GET  /api/v1/map/analyses/catalog

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/widget/{dataviewName} 
- GET  /api/v1/map/{token}/dataview/{dataviewName}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|20  |1  |20  |

-------------------------------------------------------

- GET  /{token}/{layer}/widget/{dataviewName}/search 
- GET  /{token}/dataview/{dataviewName}/search

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/analysis/node/{nodeId}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{z}/{x}/{y}@{scale_factor}?x.{format} 
- GET  /api/v1/map/{token}/{z}/{x}/{y}.{format} 
- GET  /api/v1/map/{token}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|120  |1  |120  |
|1200  |60  |600  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/attributes/{fid}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|4  |1  |4  |

-------------------------------------------------------

- GET  /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- POST /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|15  |1  |15  |

-------------------------------------------------------

- POST /api/v1/map/named/{template_id}
- GET  /api/v1/map/named/{template_id}/jsonp

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- PUT  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|15  |1  |15  |

-------------------------------------------------------

- DELETE  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |


#### Professional plans

- GET  /api/v1/map
- POST /api/v1/map

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|8  |1  |8  |

-------------------------------------------------------

- GET  /api/v1/map/static/center/{token}/{z}/{lat}/{lng}/{width}/{height}.{format}
- GET  /api/v1/map/static/bbox/{token}/{west},{south},{east},{north}/{width}/{height}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/static/named/{template_id}/{width}/{height}.{format}            

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|8  |1  |8  |

-------------------------------------------------------

- GET  /api/v1/map/analyses/catalog

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/widget/{dataviewName} 
- GET  /api/v1/map/{token}/dataview/{dataviewName}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|18  |1  |18  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/widget/{dataviewName}/search 
- GET  /api/v1/map/{token}/dataview/{dataviewName}/search

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/analysis/node/{nodeId}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{z}/{x}/{y}@{scale_factor}?x.{format} 
- GET  /api/v1/map/{token}/{z}/{x}/{y}.{format} 
- GET  /api/v1/map/{token}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|100  |1  |100  |
|1000  |60  |500  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/attributes/{fid}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|4  |1  |4  |

-------------------------------------------------------

- GET  /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- POST /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|12  |1  |12  |

-------------------------------------------------------

- POST /api/v1/map/named/{template_id}
- GET  /api/v1/map/named/{template_id}/jsonp

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- PUT  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|12  |1  |12  |

-------------------------------------------------------

- DELETE  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |


#### Free plan

- GET  /api/v1/map
- POST /api/v1/map

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |


- GET  /api/v1/map/static/center/{token}/{z}/{lat}/{lng}/{width}/{height}.{format}
- GET  /api/v1/map/static/bbox/{token}/{west},{south},{east},{north}/{width}/{height}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/static/named/{template_id}/{width}/{height}.{format}            

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- GET  /api/v1/map/analyses/catalog

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/widget/{dataviewName} 
- GET  /api/v1/map/{token}/dataview/{dataviewName}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/widget/{dataviewName}/search 
- GET  /api/v1/map/{token}/dataview/{dataviewName}/search

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/analysis/node/{nodeId}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{z}/{x}/{y}@{scale_factor}?x.{format} 
- GET  /api/v1/map/{token}/{z}/{x}/{y}.{format} 
- GET  /api/v1/map/{token}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|30  |1  |30  |
|150  |60  |75  |

-------------------------------------------------------

- GET  /api/v1/map/{token}/{layer}/attributes/{fid}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- POST /api/v1/map/named

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|4  |1  |4  |

-------------------------------------------------------

- POST /api/v1/map/named/{template_id}
- GET  /api/v1/map/named/{template_id}/jsonp

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- PUT  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|2  |1  |2  |

-------------------------------------------------------

- DELETE  /api/v1/map/named/{template_id}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |

-------------------------------------------------------

- GET  /api/v1/map/named/{template_id}/{layer}/{z}/{x}/{y}.{format}

|Requests   |Time period  |Burst  |
|---:        |---:       |---:      |
|1  |1  |1  |


### SQL API 

#### Enterprise plans

|Method   |Endpoint   |Request   |Time period  |Burst  |
| :---         | :---         |          ---: |          ---: |          ---: |
| GET POST  | /api/v2/sql            |50  |1  |50  |
| GET POST  | /api/v2/sql.{format}   |2  |1  |2  |
| POST      | /api/v2/sql/job        |2  |1  |2  |
| GET       | /api/v2/sql/job/{job_id}  |2  |1  |2  |
| DELETE    | /api/v2/sql/job/{job_id}  |2  |1  |2  |


#### Professional plans

|Method   |Endpoint   |Request   |Time period  |Burst  |
| :---         | :---         |          ---: |          ---: |          ---: |
| GET POST  | /api/v2/sql            |30  |1  |30  |
| GET POST  | /api/v2/sql.{format}   |2  |1  |2  |
| POST      | /api/v2/sql/job        |2  |1  |2  |
| GET       | /api/v2/sql/job/{job_id}  |2  |1  |2  |
| DELETE    | /api/v2/sql/job/{job_id}  |2  |1  |2  |


#### Free plan

|Method   |Endpoint   |Request   |Time period  |Burst  |
| :---         | :---         |          ---: |          ---: |          ---: |
| GET POST  | /api/v2/sql            |2  |1  |2  |
| GET POST  | /api/v2/sql.{format}   |1  |1  |1  |
| POST      | /api/v2/sql/job        |2  |1  |2  |
| GET       | /api/v2/sql/job/{job_id}  |1  |1  |1  |
| DELETE    | /api/v2/sql/job/{job_id}  |1  |1  |1  |

