import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '../../generated/prisma/client';
import { z } from 'zod';

import { prisma } from '../lib/prisma';
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key';

export const adminLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const adminLogin = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const accessToken = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, { expiresIn: '15m' });
  res.json({ accessToken });
};

export const cashierLoginSchema = z.object({
  outletId: z.string().uuid(),
  employeeId: z.string().uuid(),
  pin: z.string().length(6),
});

export const cashierLogin = async (req: Request, res: Response) => {
  const { outletId, employeeId, pin } = req.body;
  const employee = await prisma.employee.findFirst({ where: { id: employeeId, outletId } });
  
  if (!employee || !(await bcrypt.compare(pin, employee.pin))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const accessToken = jwt.sign({ employeeId: employee.id, outletId: employee.outletId, role: 'CASHIER' }, JWT_SECRET, { expiresIn: '15m' });
  res.json({ accessToken });
};
