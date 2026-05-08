function attachLocals (req, res, next) {
    res.locals = {
        traceId: req.context.traceId
    }
    next()
}
module.exports = attachLocals