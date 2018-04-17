```python
# Set your credentials.
from cartoframes import Credentials, CartoContext
cc = CartoContext(
    creds=Credentials(key='{your\_api\_key}', username='{your\_user\_name}')
)

# Save/update credentials for later use.
from cartoframes import Credentials, CartoContext
creds = Credentials(username='eschbacher', key='abcdefg')
creds.save()  \# save credentials for later use (not dependent on Python session)

# Write an existing pandas DataFrame to CARTO.
import pandas as pd
import cartoframes
df = pd.read_csv('acadia_biodiversity.csv')
cc = cartoframes.CartoContext(base_url=BASEURL,
                              api_key=APIKEY)
cc.write(df, 'acadia_biodiversity')
```