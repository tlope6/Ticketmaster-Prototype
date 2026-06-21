import { redis, ensureRedisConnected } from './queueService';

const HOLD_TTL_SECONDS = 600; // 10 minutes

/**
 * Attempts to hold a seat for a user. Fails (returns false) if someone
 * else already holds it — NX means "only set if it doesn't already exist."
 */
export async function holdSeat(eventId: string, seatId: string, userId: string) {
  await ensureRedisConnected();
  const key = `hold:${eventId}:${seatId}`;
  const result = await redis.set(key, userId, { NX: true, EX: HOLD_TTL_SECONDS });
  return result === 'OK';
}

export async function getHoldOwner(eventId: string, seatId: string) {
  await ensureRedisConnected();
  return redis.get(`hold:${eventId}:${seatId}`);
}

export async function releaseSeat(eventId: string, seatId: string) {
  await ensureRedisConnected();
  await redis.del(`hold:${eventId}:${seatId}`);
}

export async function getHoldTTL(eventId: string, seatId: string) {
  await ensureRedisConnected();
  return redis.ttl(`hold:${eventId}:${seatId}`);
}
