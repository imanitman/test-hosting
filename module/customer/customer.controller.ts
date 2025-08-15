// src/modules/customer/customer.controller.ts
import { Request, Response, Router } from 'express';

const router = Router();

router.get('/nam', (req: Request, res: Response) => {
  res.send('Customer endpoint');
});

export default router;