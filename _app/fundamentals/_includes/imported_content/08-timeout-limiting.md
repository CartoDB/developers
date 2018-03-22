## APIs with the timeout limit

- Maps API
- SQL API

## Per User

Timeout limit is on a per-user basis (or more accurately described, per user access).

## How it works

Every query has a statement timeout.

## Response Codes

When query exceeds the timeout limit, the API will return an HTTP `429 Too Many Requests` error.

## Tips

Some advise when you are having problems with timeout limit:
- Always use database indexes
- You should use batch api to insert/update/delete data

## Timeout Limits Chart

Below, you can find the values of the timeout limit by user account type. 

|Enterprise plans  |Professional plans  |Free plans  |
| ---  | ---  | ---  |
| 25 seconds  | 15 seconds  | 5 seconds  |

