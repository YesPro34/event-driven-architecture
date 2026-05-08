function requireFromEnv (key) {
    const value = process.env[key]
    if (value === undefined) {
        throw new Error(`Missing required environment variable: ${key}`)
    }
    return value
}

const packageJson = require('../package.json')


module.exports = {
    appName: requireFromEnv('APP_NAME'),
    env: requireFromEnv('NODE_ENV'),
    port: parseInt(requireFromEnv('PORT'), 10),
    version: packageJson.version,
    databaseUrl: requireFromEnv("DATABASE_URL"),
    messageStoreConnectionString:requireFromEnv('MESSAGE_STORE_CONNECTION_STRING')
}