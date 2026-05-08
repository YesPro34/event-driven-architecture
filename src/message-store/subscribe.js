function createSubscribe({ read }) {
    return function createSubscription({ streamName, handlers, subscriberId }) {
        let currentPosition = 0

        function handleMessage(message) {
            const handler = handlers[message.type]
            if (!handler) return Promise.resolve()
            return handler(message)
        }

        function processBatch(messages) {
            return messages.reduce(
                (memo, message) =>
                    memo
                        .then(() => handleMessage(message))
                        .then(() => { currentPosition = message.globalPosition }),
                Promise.resolve()
            )
        }

        function poll() {
            return read(streamName, currentPosition).then(processBatch)
        }

        function start() {
            return poll().then(() => setInterval(poll, 100))
        }

        return { start }
    }
}

module.exports = createSubscribe
