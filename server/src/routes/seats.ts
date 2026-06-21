import { Router } from 'express';
import { prisma } from '../db/prisma';
import { holdSeat, releaseSeat, getHoldTTL } from '../services/holdService';

const router = Router();

// GET /api/events/:eventId/seats — seat map with live status
router.get('/:eventId/seats', async (req, res) => {
  const seats = await prisma.seat.findMany({
    where: { eventId: req.params.eventId },
    include: { section: true },
  });
  res.json(seats);
});

// POST /api/seats/:seatId/hold — try to hold a seat
router.post('/:seatId/hold', async (req, res) => {
  const { eventId, userId } = req.body;
  const ok = await holdSeat(eventId, req.params.seatId, userId);
  if (!ok) return res.status(409).json({ error: 'Seat already held' });
  const ttl = await getHoldTTL(eventId, req.params.seatId);
  res.json({ held: true, expiresInSeconds: ttl });
});

// DELETE /api/seats/:seatId/hold — release a held seat
router.delete('/:seatId/hold', async (req, res) => {
  const { eventId } = req.body;
  await releaseSeat(eventId, req.params.seatId);
  res.json({ released: true });
});

export default router;
