import { Request, Response } from 'express';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const createTicket = async (req: Request, res: Response) => {
  const { subject, description, department, channel, priority } = req.body;

  try {
    const ticket = await prisma.ticket.create({
      data: { subject, description, department, channel, priority },
    });
    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ message: 'Error creating ticket' });
  }
};

export const listTickets = async (req: Request, res: Response) => {
  try {
    const tickets = await prisma.ticket.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tickets' });
  }
};

export const getTicketDetails = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const ticket = await prisma.ticket.findUnique({
      where: { id },
      include: { comments: { include: { user: { select: { name: true } } } } },
    });

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching ticket details' });
  }
};

export const updateTicketStatus = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const ticket = await prisma.ticket.update({
      where: { id },
      data: { status },
    });
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: 'Error updating ticket status' });
  }
};

export const addComment = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { message } = req.body;
  const userId = req.user?.id;

  try {
    const comment = await prisma.comment.create({
      data: {
        message,
        ticketId: id,
        userId,
      },
    });
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: 'Error adding comment' });
  }
};
