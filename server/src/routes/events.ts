import { Router } from 'express';
import { prisma } from '../db/prisma';

const router = Router();

// GET /api/events — list all events
router.get('/', async (req, res) => {
  const events = await prisma.event.findMany({ include: { venue: true } });
  res.json(events);
});

// GET /api/events/:id — single event with sections
router.get('/:id', async (req, res) => {
  const event = await prisma.event.findUnique({
    where: { id: req.params.id },
    include: { venue: true, sections: true },
  });
  if (!event) return res.status(404).json({ error: 'Event not found' });
  res.json(event);
});

export default router;
