class DevicesReservedError extends Error {
    constructor(message) {
        super(message);

        this.name = 'DevicesReservedError';
    }
}

module.exports = DevicesReservedError;