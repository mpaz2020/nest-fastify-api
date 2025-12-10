export default () => ({
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    apiPrefix: process.env.API_PREFIX || '/api',

    database: {
        type: process.env.DB_TYPE || 'sqlite',
        database: process.env.DB_DATABASE || 'database.sqlite',
    },

    jwt: {
        secret: process.env.JWT_SECRET || 'secret',
        expiration: process.env.JWT_EXPIRATION || '1d',
    },

    swagger: {
        title: process.env.SWAGGER_TITLE || 'NestJS API',
        description: process.env.SWAGGER_DESCRIPTION || 'API documentation',
        version: process.env.SWAGGER_VERSION || '1.0',
        tag: process.env.SWAGGER_TAG || 'default',
    },
});