const devicesService = require("../services/deviceManagerService");
const { StatusCodes } = require('http-status-codes'); 
const fs = require('fs');
const fileName = 'output.json';


class DeviceController {
    constructor() {
        this.deviceManager = devicesService;
        this.availableDevices = this.availableDevices.bind(this);
        this.takeOwner = this.takeOwner.bind(this);

    }

    async availableDevices(req, res, next) {
        try {
            const devices = await this.deviceManager.getDevices();
            // Write the formatted string to the file
            fs.writeFile(fileName, JSON.stringify(devices.data, null, 2), (err) => {
            if (err) {
                console.error('Error writing file:', err);
                return;
            }
            
            });
            console.log('JSON data has been saved to', fileName);
            const avableDevices = devices.data.devices.map(element => {

                if(element.ready == true && element.using == false && element.present == true){
                    return {present: true,owner: element?.owner?.name || null, serial: element.serial}
                }

            }).filter(element => element !== undefined);
            return res.status(StatusCodes.OK).json(avableDevices);
        } catch (err) {
            return next(err);
        }
        
    }

    async takeOwner(req, res, next){
        
        try {
            const {serial} = req.body;
            
            const device = await this.deviceManager.pairDevice(serial);
            return res.status(StatusCodes.OK).json(device.data);
            
        } catch (err) {
            return next(err);
        }
    }
}

module.exports = new DeviceController();