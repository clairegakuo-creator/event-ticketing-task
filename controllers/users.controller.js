import { store, getNextId, parseId } from "../data/store.js";

export const getAllUsers = (req, res) => {
  return res.status(200).json(store.users);
};

export const getUserById = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  const user = store.users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.status(200).json(user);
};

export const createUser = (req, res) => {
  const { name, email } = req.body ?? {};
  const errors = [];

  if (typeof name !== "string" || !name.trim()) {
    errors.push("name is required and must be a non-empty string");
  }
  if (typeof email !== "string" || !email.trim() || !email.includes("@")) {
    errors.push("email is required and must be a valid email");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const newUser = {
    id: getNextId(store.users),
    name: name.trim(),
    email: email.trim(),
  };

  store.users.push(newUser);
  return res.status(201).json(newUser);
};

export const updateUser = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  const user = store.users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email } = req.body ?? {};
  const errors = [];

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    errors.push("name must be a non-empty string");
  }
  if (
    email !== undefined &&
    (typeof email !== "string" || !email.trim() || !email.includes("@"))
  ) {
    errors.push("email must be a valid email");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  if (name !== undefined) user.name = name.trim();
  if (email !== undefined) user.email = email.trim();

  return res.status(200).json(user);
};

export const deleteUser = (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: "Invalid user ID" });
  }

  const index = store.users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  const [deletedUser] = store.users.splice(index, 1);
  return res.status(200).json({ message: "User deleted", user: deletedUser });
};
