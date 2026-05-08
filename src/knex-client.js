const Bluebird = require('bluebird')
const knex = require('knex')

async function createKnexClient ({ connectionString, migrationsTableName }) {
    const client =  await knex({           // ← pass object, not string
                client: 'pg',              // ← specify PostgreSQL driver
                connection: connectionString,
                migrations: {
                    tableName: migrationsTableName || 'knex_migrations'
            }
    })

const migrationOptions = {
tableName: migrationsTableName || 'knex_migrations'
}
console.log("DATABASE connected succesfully : )")
// Wrap in Bluebird.resolve to guarantee a Bluebird Promise down the chain
return Bluebird.resolve(client.migrate.latest(migrationOptions))
.then(() => client)

}
module.exports = createKnexClient