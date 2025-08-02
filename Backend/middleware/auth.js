
module.exports = (req, res, next) => {
    const token = req.headers.token;
    const API_KEY = process.env.AUTH_TOKEN;
    if(token !== API_KEY) {
        return res.status(401).send('Unauthorized!!!!');
    }
    next();

}