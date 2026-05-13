import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const authorization = req.get('authorization');

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token puuttuu' });
  }

  const token = authorization.replace('Bearer ', '');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;   // { userId, username, iat, exp }
    next();               // jatketaan seuraavaan käsittelijään
  } catch {
    res.status(403).json({ error: 'Token on virheellinen tai vanhentunut' });
  }
}