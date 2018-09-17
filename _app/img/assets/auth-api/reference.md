```json
{
  "type": "apis",
    "apis": [
      "sql",
      "maps"
    ]
}

{
  "type": "database",
  "tables": [
    { 
      "schema": "public",
      "name": "my_table",
      "permissions": [
        "insert",
        "select",
        "update"
      ]
    }
  ]
}

{
  "type": "dataservices",
  "services": [
    "geocoding",
    "routing",
    "isolines",
    "observatory"
  ]
}
```
