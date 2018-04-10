## Authorization

CARTO's developer platform offers a consistent, uniform way of accessing data, datasets, and APIs.

You are able to handle authorization trough the UI, [login into your CARTO dashboard](https://carto.com/login) and managing the different API Keys and its resources in there. Here you have an example of a real CARTO dashboard displaying authorization management.

![alt]({{site.baseurl}}/img/capture-dashboard-auth.png)

When you create a new API Key, you set up its name, the APIs you want to use, and the datasets and its permissions. Here you have an example of a real CARTO dashboard displaying the process of creating a new API key.

![alt]({{site.baseurl}}/img/capture-auth-new-apikey.png)

**Warning:** Changes to the key permissions are not possible once key is generated.

In addition, you are able to handle authorization through the Auth API in a more programatic way. [Learn about Auth API reference]({{site.baseurl}}/auth-api/reference/) if you choose this option.

### API authorization

Every call to CARTO's APIs must be authorized, the only exception to that rule being some API calls that retrieve public user data. Once an API call has proven to be legit, by confirming the API key is valid, it still needs to be authorized to actually perform the requested operations on the selected resources.

Authorization is achieved by using API keys attached to the requests to be authorized.

**Tip:** Authorization system works in a uniform way for any library, API, service, or tool of CARTO platform in any of its versions.

### API Keys

API keys are long strings of randomly generated characters. They are attached to API requests that require authorization, like most of the requests accepted by CARTO's APIs.

Here you have an example of a real API key in the CARTO dashboard.

![alt]({{site.baseurl}}/img/capture-auth-apikey.png)

API keys can be managed from your user profile in CARTO or from the Auth API. A variety of API keys can be created, each of those defining a different set of permissions around APIs and resources. There is also a master API key that governs API key management and provides unrestricted access to all the APIs and resources.

Here you have an example of a master API key in the CARTO dashboard.

![alt]({{site.baseurl}}/img/capture-auth-apikey-master.png)

API keys are sensitive. Please make sure you always transmit API keys over encrypted channels and never expose them to a different audience than what they were designed for. Depending on the type of access grant an API key is authorized for, misuse can be potentially dangerous. In particular, your master API key should be kept as secure and safe as possible, not using it unless absolutely necessary.

**Warning:** API keys are sensitive. Please make sure you always transmit API keys over encrypted channels and never expose them to a different audience than what they were designed for.

### User identification

API endpoints include the name of the user account where the resource to be accessed lives. API endpoints are similar to 

```python
https://{user name}.carto.com/api/...
```

or 

```python
https://{organization name}.carto.com/user/{user name}/api/...
```

So API keys refer to the CARTO account that holds the resource to be used. API keys will not identify or authenticate the user who is actually requesting access to the resource.

End user authentication and authorization needs to be performed outside CARTO, typically from the backend of the end user application. That backend will then communicate with CARTO using the appropriate API key or keys.
