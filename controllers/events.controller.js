import { store, getNextId, parseId } from "../data/store.js";

function validateEventPayload(body, isCreate = true) {
  const errors = [];
  const { title, venue, date, price, capacity } = body ?? {};

  if (isCreate || title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      errors.push("title is required and must be a non-empty string");
    }
  }
  if (isCreate || venue !== undefined) {
    if (typeof venue !== "string" || !venue.trim()) {
      errors.push("venue is required and must be a non-empty string");
    }
  }
  if (isCreate || date !== undefined) {
    if (typeof date !== "string" || !date.trim()) {
      errors.push("date is required and must be a non-empty string");
    }
  }
  if (isCreate || price !== undefined) {
    if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
      errors.push("price must be a non-negative number");
    }
  }
  if (isCreate || capacity !== undefined) {
    if (!Number.isInteger(capacity) || capacity <= 0) {
      errors.push("capacity must be a positive integer");
    }
  }

  return errors;
}

export const getAllEvents = (req, res) => {
  return res.status(200).json(store.events);
};

export const getEventById = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid event ID" });
  }

  const event = store.events.find((e) => e.id === id);
  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  return res.status(200).json(event);
};

export const createEvent = (req, res) => {
  const errors = validateEventPayload(req.body, true);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { title, venue, date, price, capacity } = req.body;
  const newEvent = {
    id: getNextId(store.events),
    title: title.trim(),
    venue: venue.trim(),
    date: date.trim(),
    price,
    capacity,
  };

  store.events.push(newEvent);
  return res.status(201).json(newEvent);
};

export const updateEvent = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid event ID" });
  }

  const event = store.events.find((e) => e.id === id);
  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  const errors = validateEventPayload(req.body, false);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { title, venue, date, price, capacity } = req.body;
  if (title !== undefined) event.title = title.trim();
  if (venue !== undefined) event.venue = venue.trim();
  if (date !== undefined) event.date = date.trim();
  if (price !== undefined) event.price = price;
  if (capacity !== undefined) event.capacity = capacity;

  return res.status(200).json(event);
};

export const deleteEvent = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid event ID" });
  }

  const index = store.events.findIndex((e) => e.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  const [deletedEvent] = store.events.splice(index, 1);
  return res.status(200).json({ message: "Event deleted", event: deletedEvent });
};
