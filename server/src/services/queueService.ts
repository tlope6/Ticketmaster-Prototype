import { createClient } from 'redis';

export const redis = createClient({ url: process.env.REDIS_URL });

redis.on('error', (err) => console.error('Redis error:', err));

let connected = false;
export async function ensureRedisConnected() {
  if (!connected) {
    await redis.connect();
    connected = true;
  }
}

/**
 * Adds a user to the waiting room for an event.
 * Score = arrival timestamp, so the sorted set naturally orders by arrival.
 */
export async function joinQueue(eventId: string, userId: string) {
  await ensureRedisConnected();
  const key = `queue:${eventId}`;
  await redis.zAdd(key, [{ score: Date.now(), value: userId }]);
  return getPosition(eventId, userId);
}

export async function getPosition(eventId: string, userId: string) {
  await ensureRedisConnected();
  const rank = await redis.zRank(`queue:${eventId}`, userId);
  return rank ?? 0;
}

/**
 * Admits the next `batchSize` people at the front of the queue.
 * Call this on an interval (e.g. every 10s) from a scheduled job.
 */
export async function admitNextBatch(eventId: string, batchSize: number) {
  await ensureRedisConnected();
  const key = `queue:${eventId}`;
  const admitted = await redis.zRange(key, 0, batchSize - 1);
  if (admitted.length > 0) {
    await redis.zRemRangeByRank(key, 0, batchSize - 1);
    await redis.sAdd(`queue:${eventId}:admitted`, admitted);
  }
  return admitted;
}

export async function isAdmitted(eventId: string, userId: string) {
  await ensureRedisConnected();
  return (await redis.sIsMember(`queue:${eventId}:admitted`, userId)) === true;
}
