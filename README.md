# Task: Event Ticketing System API (2 hours)

Using the provided JSON database (`db.json`), build a backend REST API for an Event Ticketing System with full CRUD operations for all its tables, using routes and controllers. Simulate adding, updating and deleting records, test all endpoints in Postman, and submit a GitHub repository of your code.

## Tables

| Table | Fields |
|---|---|
| users | id, name, email |
| events | id, title, venue, date, price, capacity |
| tickets | id, userId, eventId, quantity, status (booked or cancelled) |

## Endpoints

Create these five for `users`, `events` and `tickets` (15 in total).

| Method | Endpoint | Action |
|---|---|---|
| GET | /api/events | Get all |
| GET | /api/events/:id | Get one |
| POST | /api/events | Add |
| PUT | /api/events/:id | Update |
| DELETE | /api/events/:id | Delete |

## Requirements

1. Keep routes and controllers in separate files.
2. Load the data from `db.json` but do **not** write changes back to it. Restarting the server must restore the original data.
3. Validate required fields. A ticket's `userId` and `eventId` must exist.
4. Return suitable status codes: 200, 201, 400, 404.
5. Write your own routes and controllers. Do not use `json-server`.
6. Test every endpoint in Postman.





## Submit

A GitHub repository link containing your code, this README updated with run instructions, and  Do not commit `node_modules`.

## Bonus

Reject a booking if it would exceed the event's capacity.
