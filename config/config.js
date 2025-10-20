require('dotenv').config(".env");

const Joi = require('joi');

const configSchema = Joi.object({
    stf_api_url: Joi.string().required(),
    stf_api_token: Joi.string().required(),
    
});

const config = {
    stf_api_url: process.env.STF_API_URL,
    stf_api_token: process.env.STF_API_TOKEN,
    
};

const result = configSchema.validate(config);

if (result.error) {
    throw new Error(`Config validation error: ${result.error.message}`);
}

module.exports = config;