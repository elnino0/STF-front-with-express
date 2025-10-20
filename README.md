Device Management API 🎮

This is a simple Node.js API developed as an assignment for <Discolsed> to manage devices using the STF (Smartphone Test Farm) platform. It provides two endpoints for interacting with STF's device-related functionalities.

Installation 🚀

    Navigate to the project's root directory.

    Install the required Node.js packages using npm:
    Bash

npm i

To enable live-reloading during development, you can optionally install nodemon globally:
Bash

    npm i -g nodemon

Running the Application ▶️

To start the API, run the following command in the project's root directory:
Bash

# To run with nodemon (recommended for development)
nodemon index.js

# To run with standard Node.js
node index.js

The application will start on the default port. Make sure your STF instance is also running and accessible.

API Endpoints 🌐

This API provides two endpoints for managing devices:

1. /available-devices (GET)

This endpoint filters and returns a list of all available devices from the STF API. It is useful for quickly checking which devices are ready to be used.

Sample Python Code Snippet:
Python

import requests

if __name__ == '__main__':
    # The URL you want to make a request to
    url = 'http://localhost:3000/available-devices'

    # Make the GET request
    response = requests.get(url)

    # Check if the request was successful (status code 200)
    if response.status_code == 200:
        # Print the raw content of the response
        print("Response Content:")
        print(response.text)

        # Convert the JSON response into a Python dictionary
        data = response.json()
        print("\nJSON Data:")
        print(data)

    else:
        print(f"Failed to retrieve data. Status code: {response.status_code}")

2. /take-owner (POST)

This endpoint is used to take ownership of a device by calling the STF API's POST method. The request should include the serial of the device in the request body. If the specified device is unavailable, the API will return a different HTTP status code and an appropriate error message to indicate that the device cannot be claimed.

Sample Python Code Snippet:
Python

import requests
import json

if __name__ == '__main__':
    # The URL to which you want to send data
    url = 'http://localhost:3000/take-owner'

    # The data you want to send (as a Python dictionary)
    payload = {
        "serial": "emulator-5556"
    }

    # The headers to specify the content type
    headers = {
        'Content-Type': 'application/json'
    }

    # Make the POST request
    response = requests.post(url, data=json.dumps(payload), headers=headers)

    # Check if the request was successful
    if response.status_code == 200:
        print("Response Content:")
        print(response.json())
    else:
        print(f"Failed to post data. Status code: {response.status_code}")
        print(f"Failed to post data. Status code: {response.text}")

