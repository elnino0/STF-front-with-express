const apiClient  = require("../apiClient/apiClient");
const { DeviceNotAvailableError, DeviceNotFoundError } = require("../errors");
const DevicesReservedError = require("../errors/devicesReservedError");



class DeviceManagerService {
    constructor() {
        this.apiClient = apiClient;
        this.getDevices = this.getDevices.bind(this);
        this.getDeviceBySerial = this.getDeviceBySerial.bind(this);
        this.getDevpairDeviceices = this.pairDevice.bind(this);

    }

    async getDevices() {
        const devices = await apiClient.getDevices();
        return devices;
    }

    async getDeviceBySerial(serial) {
        const device = await this.apiClient.getDevices(serial);
        return device;
    }

    async pairDevice(serial) {

        try {
            const device = await this.apiClient.postUserDevice(serial);
            return device;
        } catch (error) {
            if (error.response.status == 404 && error.response.data.description == "Not Found (device)" && error.response.data.success == false) {
                throw new DeviceNotFoundError("Device not found");
            }
            
            const device = await this.getDeviceBySerial(serial);
            if (device.data.device.using == true) {
                throw new DevicesReservedError("Device is being used");
            }

            if (error.response.status == 403 && error.response.data.description == "Device is being used or not available" && error.response.data.success == false) {
                throw new DeviceNotAvailableError("Device is not available");
            }


        }
    }

    async removeDevice(serial) {
        const device =  await this.apiClient.removeDevice(serial);
        return device;
    }



}

module.exports = new DeviceManagerService();