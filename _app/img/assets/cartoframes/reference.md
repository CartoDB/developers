```python
from cartoframes.auth import Credentials, set_default_credentials
from cartoframes.data.observatory import Enrichment

set_default_credentials('creds.json')
enrichment = Enrichment()

enriched_dataset_cdf = enrichment.enrich_points(
    bikeshare_df,
    variables=['no_cars_d19dfd10']
)
```