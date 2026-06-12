-- ============================================================
-- Sample data for the Event Management System
-- ============================================================

INSERT INTO admin (username, password) VALUES ('admin', 'admin');

INSERT INTO event (eventname, event_date, event_time, location) VALUES
    ('Tech Conference 2024', '2024-02-04', '10:00 AM', 'Main Auditorium'),
    ('Spring Hackathon',     '2024-03-15', '09:00 AM', 'Lab Building B'),
    ('Career Fair',          '2024-04-10', '11:00 AM', 'Sports Complex');

INSERT INTO participant (event_id, name, email, phone) VALUES
    (1, 'Ali Khan',    'ali@example.com',   '0300-1112222'),
    (1, 'Sara Ahmed',  'sara@example.com',  '0301-3334444'),
    (2, 'Bilal Raza',  'bilal@example.com', '0302-5556666');

INSERT INTO notification (participant_id, event_id, message) VALUES
    (1, 1, 'Reminder: Tech Conference 2024 starts at 10:00 AM.'),
    (2, 1, 'Your seat for Tech Conference 2024 is confirmed.');
