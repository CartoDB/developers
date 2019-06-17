```python
from cartoframes.auth import Context
from cartoframes.viz import Map, Layer, Legend, Source
from cartoframes.data import Dataset
import pandas

context = Context(base_url='https://your_user_name.carto.com', api_key='your_api_key')

# Get the data
incident_reports_df = pandas.read_csv('https://data.sfgov.org/resource/wg3w-h783.csv')
incident_reports_df.head()

# Create a dataset
incident_reports_data = Dataset.from_dataframe(incident_reports_df)

# Visualize the data
Map(Layer(incident_reports_data))

# Upload it to your account
incident_reports_data.upload('nyc_incident_reports', context=context)

# Use built-in helper methods
from cartoframes.viz.helpers import color_category_layer

nyc_map = Map(
    color_category_layer(incident_reports_data, 'incident_day_of_week', 'Day of Week', top=7)
))

# Publish your visualization
nyc_map.publish('nyc_incident_reports')
```