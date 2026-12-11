import { store, getNextId, parseId } from "../data/store.js";

const VALID_STATUSES = ["booked", "cancelled"];

function getBookedQuantityForEvent(eventId, excludeTicketId = null) {
  return store.tickets
    .filter(
      (t) =>
        t.eventId === eventId &&
        t.status === "booked" &&
        t.id !== excludeTicketId
    )
    .reduce((sum, t) => sum + Number(t.quantity || 0), 0);
}

export const getAllTickets = (req, res) => {
  return res.status(200).json(store.tickets);
};

export const getTicketById = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid ticket ID" });
  }

  const ticket = store.tickets.find((t) => t.id === id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  return res.status(200).json(ticket);
};

export const createTicket = (req, res) => {
  const { userId, eventId, quantity, status = "booked" } = req.body ?? {};
  const errors = [];

  if (!Number.isInteger(userId) || userId <= 0) {
    errors.push("userId is required and must be a positive integer");
  }
  if (!Number.isInteger(eventId) || eventId <= 0) {
    errors.push("eventId is required and must be a positive integer");
  }
  if (!Number.isInteger(quantity) || quantity <= 0) {
    errors.push("quantity is required and must be a positive integer");
  }
  if (!VALID_STATUSES.includes(status)) {
    errors.push("status must be 'booked' or 'cancelled'");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const userExists = store.users.some((u) => u.id === userId);
  if (!userExists) {
    return res.status(404).json({ error: "User not found for userId" });
  }

  const event = store.events.find((e) => e.id === eventId);
  if (!event) {
    return res.status(404).json({ error: "Event not found for eventId" });
  }

  if (status === "booked") {
    const currentlyBooked = getBookedQuantityForEvent(eventId);
    if (currentlyBooked + quantity > event.capacity) {
      return res.status(400).json({
        error: `Booking exceeds event capacity (${event.capacity}). Currently booked: ${currentlyBooked}`,
      });
    }
  }

  const newTicket = {
    id: getNextId(store.tickets),
    userId,
    eventId,
    quantity,
    status,
  };

  store.tickets.push(newTicket);
  return res.status(201).json(newTicket);
};

export const updateTicket = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid ticket ID" });
  }

  const ticket = store.tickets.find((t) => t.id === id);
  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  const { userId, eventId, quantity, status } = req.body ?? {};
  const errors = [];

  if (userId !== undefined && (!Number.isInteger(userId) || userId <= 0)) {
    errors.push("userId must be a positive integer");
  }
  if (eventId !== undefined && (!Number.isInteger(eventId) || eventId <= 0)) {
    errors.push("eventId must be a positive integer");
  }
  if (quantity !== undefined && (!Number.isInteger(quantity) || quantity <= 0)) {
    errors.push("quantity must be a positive integer");
  }
  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    errors.push("status must be 'booked' or 'cancelled'");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const nextUserId = userId ?? ticket.userId;
  const nextEventId = eventId ?? ticket.eventId;
  const nextQuantity = quantity ?? ticket.quantity;
  const nextStatus = status ?? ticket.status;

  if (!store.users.some((u) => u.id === nextUserId)) {
    return res.status(404).json({ error: "User not found for userId" });
  }

  const targetEvent = store.events.find((e) => e.id === nextEventId);
  if (!targetEvent) {
    return res.status(404).json({ error: "Event not found for eventId" });
  }

  if (nextStatus === "booked") {
    const bookedElsewhere = getBookedQuantityForEvent(nextEventId, ticket.id);
    if (bookedElsewhere + nextQuantity > targetEvent.capacity) {
      return res.status(400).json({
        error: `Updated booking exceeds event capacity (${targetEvent.capacity}). Currently booked on other tickets: ${bookedElsewhere}`,
      });
    }
  }

  ticket.userId = nextUserId;
  ticket.eventId = nextEventId;
  ticket.quantity = nextQuantity;
  ticket.status = nextStatus;

  return res.status(200).json(ticket);
};

export const deleteTicket = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid ticket ID" });
  }

  const index = store.tickets.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Ticket not found" });
  }

  const [deletedTicket] = store.tickets.splice(index, 1);
  return res.status(200).json({ message: "Ticket deleted", ticket: deletedTicket });
};
