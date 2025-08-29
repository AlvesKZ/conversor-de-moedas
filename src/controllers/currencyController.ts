import { Router } from 'express';
import { currencyService } from '../services/currencyService';

export const currencyRouter = Router();

currencyRouter.get('/currencies', async (_req, res, next) => {
  try {
    const list = await currencyService.listAvailable();
    res.json(list);
  } catch (err) {
    next(err);
  }
});

currencyRouter.get('/rate/:from/:to', async (req, res, next) => {
  try {
    const { from, to } = req.params;
    const rate = await currencyService.getRate(from, to);
    res.json(rate);
  } catch (err) {
    next(err);
  }
});

currencyRouter.post('/convert', async (req, res, next) => {
  try {
    const { from, to, amount } = req.body ?? {};
    const converted = await currencyService.convert({ from, to, amount });
    res.json(converted);
  } catch (err) {
    next(err);
  }
});



