const camelCaseKeys = require('../camelcase-keys')

const getCategoryMessagesSql =
    'SELECT * FROM get_category_messages($1, $2, $3)'

function createRead({ db }) {
    return (streamName, fromPosition = 0, maxMessages = 100) => {
        const values = [streamName, fromPosition, maxMessages]
        return db.query(getCategoryMessagesSql, values)
            .then(res => camelCaseKeys(res.rows))
    }
}

module.exports = createRead
