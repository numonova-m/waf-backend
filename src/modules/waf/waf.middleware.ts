import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class WafMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const patterns = [/<script>/i, /SELECT.*FROM/i, /DROP TABLE/i];

    const data = JSON.stringify(req.body) + req.url;

    for (const pattern of patterns) {
      if (pattern.test(data)) {
        return res.status(403).json({
          message: 'Blocked by WAF',
        });
      }
    }

    next();
  }
}
