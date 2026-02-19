-- Seed sample complaints for Tirunelveli
INSERT INTO public.complaints (title, description, category, status, latitude, longitude, address, reporter_name, reporter_phone, upvotes, escalated, created_at) VALUES
  ('Overflowing garbage bin near bus stand', 'The garbage bin near the central bus stand has been overflowing for 3 days. Causing a terrible smell and attracting flies.', 'garbage', 'pending', 8.7139, 77.7567, 'Central Bus Stand, Tirunelveli Junction', 'Rajesh Kumar', '9876543210', 12, false, now() - interval '2 days'),
  ('Large pothole on High Road', 'Dangerous pothole near the temple entrance on High Road. Multiple accidents reported.', 'pothole', 'in_progress', 8.7280, 77.7130, 'High Road, Near Nellaiappar Temple', 'Priya Devi', '9876543211', 24, false, now() - interval '5 days'),
  ('Blocked drainage in Palayamkottai', 'Storm drain is completely blocked causing water stagnation. Mosquito breeding ground.', 'drainage', 'pending', 8.7195, 77.7423, 'Palayamkottai Main Road', 'Muthu Selvam', '9876543212', 8, true, now() - interval '7 days'),
  ('Streetlight not working at Melapalayam', 'Three streetlights on the stretch from Melapalayam junction to the mosque are not working for over a week.', 'streetlight', 'resolved', 8.7050, 77.7350, 'Melapalayam Junction', 'Fatima Bee', '9876543213', 15, false, now() - interval '10 days'),
  ('No water supply in Thatchanallur', 'No water supply for the past 48 hours in Thatchanallur area. Multiple families affected.', 'water_supply', 'in_progress', 8.7400, 77.7200, 'Thatchanallur, Ward 12', 'Ganesh Babu', '9876543214', 31, true, now() - interval '3 days'),
  ('Stray dog menace near school', 'Pack of stray dogs near Government School causing safety concerns for children.', 'stray_animals', 'pending', 8.7100, 77.7500, 'Near Govt. Higher Secondary School, Town Hall Road', 'Lakshmi Narayanan', '9876543215', 19, false, now() - interval '1 day'),
  ('Garbage dumping on empty plot', 'People are dumping garbage on the vacant plot near the railway crossing. Health hazard.', 'garbage', 'pending', 8.7220, 77.7300, 'Near Railway Crossing, NGO Colony', 'Saravanan P', '9876543216', 6, false, now() - interval '4 days'),
  ('Pothole cluster on Bypass Road', 'Series of potholes on the Tirunelveli bypass road near SPIC. Very dangerous for two-wheelers.', 'pothole', 'pending', 8.6900, 77.7600, 'Bypass Road, Near SPIC Nagar', 'Anitha Rani', '9876543217', 42, true, now() - interval '12 days'),
  ('Drainage overflow during rain', 'Drainage system overflows every time it rains near Vannarpettai market. Shops getting flooded.', 'drainage', 'in_progress', 8.7160, 77.7510, 'Vannarpettai Market Area', 'Mohamed Ismail', '9876543218', 17, false, now() - interval '6 days'),
  ('Broken streetlight pole', 'A streetlight pole is broken and leaning dangerously on the footpath near the hospital.', 'streetlight', 'resolved', 8.7300, 77.7150, 'Near Tirunelveli Medical College Hospital', 'Dr. Senthil Kumar', '9876543219', 9, false, now() - interval '15 days');

-- Seed leaderboard entries
INSERT INTO public.leaderboard (reporter_name, reporter_phone, points, complaints_count) VALUES
  ('Rajesh Kumar', '9876543210', 120, 8),
  ('Priya Devi', '9876543211', 95, 6),
  ('Muthu Selvam', '9876543212', 80, 5),
  ('Fatima Bee', '9876543213', 70, 4),
  ('Ganesh Babu', '9876543214', 65, 4),
  ('Lakshmi Narayanan', '9876543215', 55, 3),
  ('Saravanan P', '9876543216', 45, 3),
  ('Anitha Rani', '9876543217', 40, 2),
  ('Mohamed Ismail', '9876543218', 35, 2),
  ('Dr. Senthil Kumar', '9876543219', 30, 2);
