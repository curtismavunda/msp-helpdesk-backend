import { Router } from 'express';
import {
  createTicket,
  listTickets,
  getTicketDetails,
  updateTicketStatus,
  addComment,
} from '../controllers/ticketController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.post('/', createTicket);
router.get('/', authenticate, listTickets);
router.get('/:id', authenticate, getTicketDetails);
router.patch('/:id', authenticate, updateTicketStatus);
router.post('/:id/comments', authenticate, addComment);

export default router;
