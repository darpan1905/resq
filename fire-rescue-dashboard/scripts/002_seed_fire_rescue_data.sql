-- Seed data for fire rescue application
-- This script populates the database with sample data for testing

-- Insert sample teams
INSERT INTO public.teams (team_number, name, captain_name, captain_phone, member_count, location_address, status) VALUES
('TEAM-001', 'Engine Company 1', 'Captain Mike Rodriguez', '(555) 0101', 4, '123 Fire Station Rd, Downtown', 'available'),
('TEAM-002', 'Ladder Company 2', 'Captain Sarah Johnson', '(555) 0102', 5, '456 Emergency Ave, Midtown', 'dispatched'),
('TEAM-003', 'Rescue Squad 3', 'Captain David Chen', '(555) 0103', 6, '789 Rescue Blvd, Uptown', 'on_scene'),
('TEAM-004', 'Hazmat Unit 4', 'Captain Lisa Thompson', '(555) 0104', 3, '321 Safety St, Industrial', 'available'),
('TEAM-005', 'Paramedic Unit 5', 'Captain James Wilson', '(555) 0105', 2, '654 Medical Way, Hospital District', 'returning')
ON CONFLICT (team_number) DO NOTHING;

-- Insert sample equipment
INSERT INTO public.equipment (team_id, name, type, status, last_maintenance, next_maintenance) VALUES
((SELECT id FROM public.teams WHERE team_number = 'TEAM-001'), 'Fire Engine 1', 'Fire Truck', 'operational', NOW() - INTERVAL '30 days', NOW() + INTERVAL '60 days'),
((SELECT id FROM public.teams WHERE team_number = 'TEAM-001'), 'Water Pump System', 'Pump', 'operational', NOW() - INTERVAL '15 days', NOW() + INTERVAL '75 days'),
((SELECT id FROM public.teams WHERE team_number = 'TEAM-002'), 'Aerial Ladder', 'Ladder', 'operational', NOW() - INTERVAL '45 days', NOW() + INTERVAL '45 days'),
((SELECT id FROM public.teams WHERE team_number = 'TEAM-003'), 'Rescue Vehicle', 'Rescue Truck', 'maintenance', NOW() - INTERVAL '60 days', NOW() + INTERVAL '30 days'),
((SELECT id FROM public.teams WHERE team_number = 'TEAM-004'), 'Hazmat Suits', 'Safety Equipment', 'operational', NOW() - INTERVAL '20 days', NOW() + INTERVAL '70 days'),
((SELECT id FROM public.teams WHERE team_number = 'TEAM-005'), 'Ambulance', 'Medical Vehicle', 'operational', NOW() - INTERVAL '10 days', NOW() + INTERVAL '80 days');

-- Insert sample incidents
INSERT INTO public.incidents (incident_number, title, description, severity, status, location_address, reporter_name, reporter_phone, reporter_email, created_at) VALUES
('INC-2024-001', 'Apartment Building Fire', 'Fire reported on 3rd floor of residential building. Multiple residents evacuated.', 'high', 'in_progress', '123 Oak Street, Apartment Complex A', 'John Smith', '(555) 1001', 'john.smith@email.com', NOW() - INTERVAL '2 hours'),
('INC-2024-002', 'Kitchen Fire', 'Small kitchen fire in single family home. Fire contained to kitchen area.', 'medium', 'resolved', '456 Pine Avenue, House #12', 'Mary Johnson', '(555) 1002', 'mary.j@email.com', NOW() - INTERVAL '5 hours'),
('INC-2024-003', 'Warehouse Fire', 'Large industrial fire at storage warehouse. Hazardous materials present.', 'critical', 'active', '789 Industrial Blvd, Warehouse District', 'Bob Wilson', '(555) 1003', 'bob.wilson@company.com', NOW() - INTERVAL '30 minutes'),
('INC-2024-004', 'Vehicle Fire', 'Car fire on highway. Vehicle fully engulfed.', 'medium', 'dispatched', 'Highway 101, Mile Marker 45', 'Emergency Dispatch', '(555) 911', 'dispatch@fire.gov', NOW() - INTERVAL '15 minutes'),
('INC-2024-005', 'Grass Fire', 'Wildfire spreading near residential area. Wind conditions favorable.', 'high', 'active', 'Hillside Drive, Near Forest Preserve', 'Park Ranger', '(555) 1005', 'ranger@parks.gov', NOW() - INTERVAL '1 hour');

-- Insert sample dispatches
INSERT INTO public.dispatches (incident_id, team_id, status, dispatched_at, arrived_at, notes) VALUES
((SELECT id FROM public.incidents WHERE incident_number = 'INC-2024-001'), (SELECT id FROM public.teams WHERE team_number = 'TEAM-002'), 'on_scene', NOW() - INTERVAL '1 hour 45 minutes', NOW() - INTERVAL '1 hour 30 minutes', 'First responder on scene. Establishing water supply.'),
((SELECT id FROM public.incidents WHERE incident_number = 'INC-2024-001'), (SELECT id FROM public.teams WHERE team_number = 'TEAM-003'), 'on_scene', NOW() - INTERVAL '1 hour 30 minutes', NOW() - INTERVAL '1 hour 15 minutes', 'Rescue operations in progress. 2 residents evacuated.'),
((SELECT id FROM public.incidents WHERE incident_number = 'INC-2024-003'), (SELECT id FROM public.teams WHERE team_number = 'TEAM-004'), 'en_route', NOW() - INTERVAL '25 minutes', NULL, 'Hazmat team dispatched. ETA 10 minutes.'),
((SELECT id FROM public.incidents WHERE incident_number = 'INC-2024-004'), (SELECT id FROM public.teams WHERE team_number = 'TEAM-001'), 'dispatched', NOW() - INTERVAL '10 minutes', NULL, 'Engine company dispatched to vehicle fire.'),
((SELECT id FROM public.incidents WHERE incident_number = 'INC-2024-005'), (SELECT id FROM public.teams WHERE team_number = 'TEAM-002'), 'dispatched', NOW() - INTERVAL '45 minutes', NULL, 'Ladder company dispatched to wildfire.');
