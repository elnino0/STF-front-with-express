const express = require('express');
const router = express.Router();
const validateRequestBody  = require('../middlewares/validaterequestbody.middleware');
const schema = require('../schemas/takeOwnerSchema');

const devicemanagerController = require('../controllers/devicesController');

router.get('/available-devices', devicemanagerController.availableDevices);
router.post('/take-owner', validateRequestBody(schema),devicemanagerController.takeOwner);

module.exports = router;