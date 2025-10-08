const JWT = require('jsonwebtoken')


// a simple next function is called middleware function..
// as it handles queries and then sends it to the next function hence becoming the middleware...

module.exports = async (req, res, next) => {
    // token is always stored in the request's header and the body contains all the data held by the request...
    // json web token has a format (Bearer naming convention) hence we split it to get only the required information...
    try {
        const token = req.headers['authorization'].split(" ")[1]
        JWT.verify(token, process.env.JWT_SECRET, (err, decode) => {
            if (err) {
                return res.status(200).send({ message: 'Authorization Failed', success: false })
            }
            else {
                req.body.userId = decode.id
                next()
            }
        })

    } catch (error) {
        console.log(error)
        res.status(401).send({ message: 'Authorization Failed', success: false })
    }

}