import { Request, Response, NextFunction } from 'express';
import { sendResponse } from '../utils/responseHelper';
import { prisma } from '../lib/prisma';

export const authorize = (permissionCode: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user) return sendResponse(res, 401, false, 'Unauthorized');

    // Fetch user with role and permissions
    const userData = await prisma.user.findUnique({
      where: { id: user.id },
      include: { roleRel: { include: { permissions: { include: { permission: true } } } } }
    });

    const hasPermission = userData?.roleRel?.permissions.some(p => p.permission.code === permissionCode);
    if (!hasPermission) return sendResponse(res, 403, false, 'Forbidden');
    
    next();
  };
};

export const checkRole = (roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user || !roles.includes(user.role)) return sendResponse(res, 403, false, 'Forbidden');
    next();
  };
};

export const checkPermission = (code: string) => authorize(code);

export const checkResource = (resource: string, action: string) => {
  return authorize(`${resource.toUpperCase()}:${action.toUpperCase()}`);
};

// Legacy authMiddleware for existing routes
export const authMiddleware = (roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    if (!user || !roles.includes(user.role)) return sendResponse(res, 403, false, 'Forbidden');
    next();
  };
};
