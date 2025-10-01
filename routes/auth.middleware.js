const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) return res.status(401).json({ message: 'Token manquant' });

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // On stocke les infos de l'user ici
        next();
    } catch (err) {
        return res.status(403).json({ message: 'Token invalide' });
    }
};

module.exports = { verifyToken };