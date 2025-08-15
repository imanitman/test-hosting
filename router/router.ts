// src/routes/v1.ts
import { Router } from 'express';
import customerRouter from '../module/customer/customer.controller';

const v1Router = Router(); // Đổi tên biến cho rõ ràng

v1Router.use('/customer', customerRouter);

export default v1Router; // Chỉ export router, không .use ở đây