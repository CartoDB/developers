```bash
# Single SQL Statement
curl -X GET \
https://username.carto.com/api/v2/sql?q=SELECT count(*) FROM cities

# SQL Statement
curl -X POST -H "Content-Type: application/json" -d '{ \
  "query": "SELECT count(*) FROM cities", \
  "filename": "number_of_cities.json" \
}' "https://username.carto.com/api/v2/sql"

# Batch Queries
curl -X POST -H "Content-Type: application/json" -d '{ \
  "query": "UPDATE nasdaq SET price = '$101.00' WHERE company = 'CARTO'", \
}' "https://username.carto.com/api/v2/sql/job"
```