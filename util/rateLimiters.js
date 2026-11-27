import rateLimit from "express-rate-limit";

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  message: { status: 'fail', message: 'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.' }
})

export const appLimiter = rateLimit({
  limit: 100,
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-8',
  message: { status: 'fail', message: 'Demasiados intentos desde esta dirección IP. Intenta de nuevo en 15 minutos.' }
})