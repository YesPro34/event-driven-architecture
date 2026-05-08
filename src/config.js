const createKnexClient = require('./knex-client')
const createHomeApp = require('./app/home')
const createRecordViewingsApp = require('./app/record-viewings')
const createPostgresClient = require('./postgres-client')
const createMessageStore = require('./message-store')
const createHomePageAggregator = require('./aggregators/home-page')

function createConfig ({ env }) {

    const KnexClient = createKnexClient({
        connectionString: env.databaseUrl
    })

    const postgresClient = createPostgresClient({
        connectionString: env.messageStoreConnectionString
    })

    const messageStore = createMessageStore({ db: postgresClient })


    const homeApp = createHomeApp({db : KnexClient})
    const recordViewingsApp = createRecordViewingsApp({ messageStore })

    const homePageAggregator = createHomePageAggregator({
        db: KnexClient,
        messageStore
    })

    const aggregators = [
         homePageAggregator,
    ]
    const components = [
    ]


    return {
        env,
        //db,
        homeApp,
        recordViewingsApp,
        messageStore,
        homePageAggregator,
        aggregators,
        components
    }
}
module.exports = createConfig