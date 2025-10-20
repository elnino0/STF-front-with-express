

class DeviceNotAvailableError extends Error {
    constructor(message) {
        super(message);

        this.name = 'DeviceNotAvailableError';
    }
}

module.exports = DeviceNotAvailableError;