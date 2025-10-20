const axios = require('axios');
const config = require('../config/config');
const accesstoken = config.stf_api_token
apiPrefix = config.stf_api_url
const apiClient = axios.create({
    baseURL: apiPrefix,
    headers: {
        'Content-Type': 'application/json'
    }
});

class ApiClient {
    constructor() {
        this.apiClient = apiClient;
           this.apiClient.defaults.headers.common['Authorization'] = `Bearer ${accesstoken}`

    }

    getDevices(id) {
        if (id) {
            return this.apiClient.get(`/devices/${id}`);
        }

        return this.apiClient.get(`/devices`);
    }

    getUser() {
        return this.apiClient.get(`/user`);
    }

    getUserDevices() {
        return this.apiClient.get(`/user/devices`);
    }

    postUserDevice(serial) {
        const data = { serial };
        console.log(data);
        return this.apiClient.post(`/user/devices`, data);
    }

    removeUserDevice(serial) {
        return this.apiClient.delete(`/user/devices/${serial}`);
    }
}

module.exports = new ApiClient();