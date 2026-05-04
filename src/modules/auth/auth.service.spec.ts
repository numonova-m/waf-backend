import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { attempts } from '../storage/memory.store';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  private correctPassword = 'Malika@2025!';

  login(username: string, password: string) {
    if (!attempts[username]) {
      attempts[username] = { count: 0, blockedUntil: null };
    }

    const user = attempts[username];

    if (user.blockedUntil && user.blockedUntil > Date.now()) {
      return { message: 'Blocked. Try later' };
    }

    if (password !== this.correctPassword) {
      user.count++;

      if (user.count >= 3) {
        user.blockedUntil = Date.now() + 60000;
        user.count = 0;
        return { message: 'Blocked for 1 minute' };
      }

      return { message: 'Wrong password' };
    }

    user.count = 0;

    // 🔥 TOKEN yaratish
    const token = this.jwtService.sign({ username });

    return {
      message: 'Login success',
      token,
    };
  }
}
