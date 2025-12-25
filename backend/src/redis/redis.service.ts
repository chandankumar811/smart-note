import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  private redis: Redis;

  constructor() {
    this.redis = new Redis(process.env.REDIS_URL!, {
      tls: {},
      maxRetriesPerRequest: 0,
      enableReadyCheck: false,
    });

    this.redis.on('connect', () => {
      console.log('✅ Redis connected');
    });

    this.redis.on('error', (err) => {
      console.error('❌ Redis error:', err.message);
    });
  }

  async set(key: string, value: string, ttl?: number) {
    if (ttl) {
      await this.redis.set(key, value, 'EX', ttl);
    } else {
      await this.redis.set(key, value);
    }
  }

  async get(key: string) {
    return this.redis.get(key);
  }

  async del(key: string): Promise<number> {
  return this.redis.del(key);
}


  async hset(key: string, data: Record<string, any>) {
    await this.redis.hset(key, data);
  }

  async hgetall(key: string) {
    return this.redis.hgetall(key);
  }
}
