import { Router } from 'express';
import { joinQueue, getPosition, isAdmitted } from '../services/queueService';

const router = Router();

// POST /api/queue/:eventId/join — enter the waiting room
router.post('/:eventId/join', async (req, res) => {
  const { userId } = req.body;
  const position = await joinQueue(req.params.eventId, userId);
  res.json({ position });
});

// GET /api/queue/:eventId/status?userId=... — check position / admission
router.get('/:eventId/status', async (req, res) => {
  const userId = req.query.userId as string;
  const admitted = await isAdmitted(req.params.eventId, userId);
  if (admitted) return res.json({ admitted: true });
  const position = await getPosition(req.params.eventId, userId);
  res.json({ admitted: false, position });
});

export default router;
