function lastResortErrorHandler (err, req, res, next) {
    const traceId = req.context ? req.context.traceId : 'unknown'
    console.error(`Error processing request ${traceId}:`, err)
    if (res.headersSent) {
        return next(err)
    }
    res.status(500).json({
        error: 'An unexpected error occurred.',
        traceId
    })
}
module.exports = lastResortErrorHandler