import { Injectable } from '@nestjs/common';
import { attempts } from '../storage/memory.store';

@Injectable()
export class AuthService {
  private correctPassword = '123456';

  login(username: string, password: string) {
    if (!attempts[username]) {
      attempts[username] = { count: 0, blockedUntil: null };
    }

    const user = attempts[username];

    // blok tekshirish
    if (user.blockedUntil && user.blockedUntil > Date.now()) {
      return { message: 'Blocked. Try later' };
    }

    // noto‘g‘ri parol
    if (password !== this.correctPassword) {
      user.count++;

      if (user.count >= 3) {
        user.blockedUntil = Date.now() + 60000; // 1 min
        user.count = 0;
        return { message: 'Blocked for 1 minute' };
      }

      return { message: 'Wrong password' };
    }

    // success
    user.count = 0;
    return { message: 'Login success' };
  }
}
