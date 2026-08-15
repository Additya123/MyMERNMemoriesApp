import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET || 'test';

const auth = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];
        const isCustomAuth = token.length < 500; // Check if it's our custom token or Google OAuth token

        let decodedData;

        if (token && isCustomAuth) {
            decodedData = jwt.verify(token, secret);
            req.userId = decodedData?.id;
        } else {
            // For Google OAuth (if implemented later)
            // decodedData = jwt.decode(token);
            // req.userId = decodedData?.sub;
        }

        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Unauthorized" });
    }
};

export default auth;
