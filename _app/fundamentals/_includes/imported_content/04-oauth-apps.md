## OAuth applications

CARTO allows you to register external applications on your CARTO account, no matter if you have an individual or organizational plan.

The users of your application will be able to authenticate against their CARTO accounts by using the [OAuth 2.0 protocol](https://oauth.net/2). You can find more information about the OAuth flow [here](({{site.baseurl}}/fundamentals/oauth-flow)).

Below you will find information about how to manage your own and connected applications.

### Application management

If you are already a CARTO user, you can manage your OAuth apps through the user interface after [logging in to your CARTO account](https://carto.com/login). If you are not, you can either [sign up for a 14-day Professional plan trial](https://carto.com/signup/) or [contact our sales team](https://carto.com/contact/) to get full access to our development platform.

OAuth apps are managed from developer settings, under your profile settings, as well as your API Keys and Mobile apps.

![OAuth apps tab in Developer settings]({{site.baseurl}}/img/developer-settings.png)

#### Create an app

You can create a new OAuth app by clicking on the `NEW OAUTH APP` button. You will have to provide a name, website URL and at least one callback URL. Optionally, you can also add a description and a logo, which will be shown to your users when requesting access.

After that, you will see the client ID and client secret of your application, required for the authorization flow.

![App creation form]({{site.baseurl}}/img/create-app.png)

#### Edit an app

By clicking on the `EDIT` button from any of the listed apps, you will be able to edit the information provided at creation.

Also, you could check the client ID and client secret of the application, required to request authorization and token. The client ID is not editable, but you can reset your client secret, which will inmediately revoke the access for all the related api keys, and generate a new one.

![App edition]({{site.baseurl}}/img/edit-app.png)

#### Remove an app

At the bottom of the edition view, there is a button to `Delete my app`. This operation cannot be undone and will revoke the access from all the users, showing them a notification on their CARTO accounts. The datasets created by the app will not be deleted.

#### Manage connected apps

You can manage apps you have granted permission at any time from the `Connected apps` section in your profile settings.

![Connected apps]({{site.baseurl}}/img/connected-apps.png)

It will show a list, including name, description and icon, and access the website of each one by clicking on the name.

Also, you will be able to revoke the access of any of them to your account by clicking on the `Revoke access` button. That way, the existing API keys will stop working inmediately, but the datasets created by the app will remain on your account.
