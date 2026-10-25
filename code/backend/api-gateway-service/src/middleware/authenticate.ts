import { asyncHandler } from './errorHandling.js';

interface User {
  user: {
    sub: number;
  };
}

export const authenticate = asyncHandler(async (req, res, next) => {
    if (req.url === "/login" || req.url.startsWith("/cars/photos/")) {
        next();
        return;
    }
    const authServiceUrl = process.env.AUTH_SERVICE_URL
    const header = "Bearer " + req.headers.authorization;
    const response = await fetch(`${authServiceUrl}/auth/verify`, {
        headers: { Authorization: header },
    });
    if (!response.ok) {
        res.status(401).json({ error: 'Invalid or expired token' });
        return;
    }
    const { user } = await response.json() as User;
    req.headers['user_id'] = String(user.sub);
    next();
});


