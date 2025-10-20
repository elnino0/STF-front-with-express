class DeviceNotFoundError extends Error {
    constructor(message) {
        super(message);

        this.name = 'DeviceNotFound';
    }
}

module.exports = DeviceNotFoundError;