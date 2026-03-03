-- Sample seed data for demo application
-- Facilities
INSERT INTO facility (id, name, location, capacity) VALUES (1, 'Main Lecture Hall', 'Main Building', 120) ON CONFLICT (id) DO NOTHING;
INSERT INTO facility (id, name, location, capacity) VALUES (2, 'Computer Lab 1', 'Science Block', 40) ON CONFLICT (id) DO NOTHING;
INSERT INTO facility (id, name, location, capacity) VALUES (3, 'Conference Room A', 'Admin Block', 25) ON CONFLICT (id) DO NOTHING;
INSERT INTO facility (id, name, location, capacity) VALUES (4, 'Gymnasium', 'Recreation Center', 200) ON CONFLICT (id) DO NOTHING;

-- Users
INSERT INTO users (id, name, email, role) VALUES (1, 'Alice', 'alice@example.com', 'STUDENT') ON CONFLICT (id) DO NOTHING;
INSERT INTO users (id, name, email, role) VALUES (2, 'Bob', 'bob@example.com', 'STUDENT') ON CONFLICT (id) DO NOTHING;
INSERT INTO users (id, name, email, role) VALUES (3, 'Dr. Smith', 'smith@example.edu', 'STAFF') ON CONFLICT (id) DO NOTHING;
INSERT INTO users (id, name, email, role) VALUES (4, 'Charlie', 'charlie@example.com', 'STUDENT') ON CONFLICT (id) DO NOTHING;

-- Bookings
-- Columns: id, facility_id, user_id, date, start_time, end_time, status
INSERT INTO booking (id, facility_id, user_id, date, start_time, end_time, status) VALUES (1, 1, 1, '2026-03-10', '09:00:00', '11:00:00', 'CONFIRMED') ON CONFLICT (id) DO NOTHING;
INSERT INTO booking (id, facility_id, user_id, date, start_time, end_time, status) VALUES (2, 2, 2, '2026-03-11', '14:00:00', '16:00:00', 'CONFIRMED') ON CONFLICT (id) DO NOTHING;
INSERT INTO booking (id, facility_id, user_id, date, start_time, end_time, status) VALUES (3, 3, 3, '2026-03-12', '10:00:00', '12:00:00', 'CANCELLED') ON CONFLICT (id) DO NOTHING;
INSERT INTO booking (id, facility_id, user_id, date, start_time, end_time, status) VALUES (4, 4, 4, '2026-03-15', '18:00:00', '20:00:00', 'CONFIRMED') ON CONFLICT (id) DO NOTHING;

-- End of sample seed data
