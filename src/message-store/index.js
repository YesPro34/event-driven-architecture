const createWrite = require('./write')
const createRead = require('./read')
const createSubscribe = require('./subscribe')

function createMessageStore ({ db }) {
    const write = createWrite({ db })
    const read = createRead({ db })
    const createSubscription = createSubscribe({ read })

    return {
        write,
        read,
        createSubscription,
    }
}

module.exports = createMessageStore