import { Request, Response, NextFunction } from 'express';

const middleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];

    if (token === 'fake-jwt-token' || token === 'new-fake-jwt-token') {
        return next();
    }

    return res.status(401).json({ message: 'Unauthorized' });
};

export default middleware;