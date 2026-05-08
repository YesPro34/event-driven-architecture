class VersionConflictError extends Error {
    constructor(streamName, actualVersion, expectedVersion) {
        super(
            `Version conflict in stream '${streamName}': ` +
            `expected version ${expectedVersion}, but actual version was ${actualVersion}`
        )
        
        this.name = 'VersionConflictError'
        this.streamName = streamName
        this.actualVersion = actualVersion
        this.expectedVersion = expectedVersion
    }
}

module.exports = VersionConflictError