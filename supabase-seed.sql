-- SmartManager Sales CRM — optional sample data
-- Run this ONCE in Supabase's SQL Editor if you want some starter records to
-- explore the app with. This is entirely optional — the app itself never
-- seeds or re-seeds data automatically, so running this is the only way
-- sample data appears, and deleting these rows later is permanent (as it
-- should be for any real data).

insert into clinics (clinic_name, country, city, specialty, num_doctors, num_branches, contact_person, position, email, mobile, whatsapp, website, current_software, pain_points, lead_score, status, assigned_salesperson, notes) values
('Al Noor Medical Center', 'Saudi Arabia', 'Riyadh', 'Multi-specialty', 12, 3, 'Dr. Layla Haddad', 'Owner', 'contact1@alnoorclinic.com', '+971501234567', '+971501234567', 'www.alnoorclinic.com', 'Spreadsheets', 'Manual appointment booking causing double bookings', 78, 'Proposal Sent', 'Sarah Chen', 'Initial contact made via LinkedIn outreach campaign.'),
('Emirates Smile Dental', 'United Arab Emirates', 'Dubai', 'Dental', 6, 2, 'Omar Khalil', 'Clinic Manager', 'contact2@emiratesclinic.com', '+971502234568', '+971502234568', 'www.emiratesclinic.com', 'Competitor A', 'No centralized patient records across branches', 55, 'Negotiation', 'Ahmed Al-Farsi', 'Initial contact made via LinkedIn outreach campaign.'),
('Nile Family Clinic', 'Egypt', 'Cairo', 'General Practice', 8, 1, 'Dr. Yousef Mansour', 'Operations Director', 'contact3@nileclinic.com', '+971503234569', '+971503234569', 'www.nileclinic.com', 'None', 'Billing errors and delayed insurance claims', 60, 'Free Trial', 'Maria Santos', 'Initial contact made via LinkedIn outreach campaign.'),
('Amman Skin & Laser', 'Jordan', 'Amman', 'Dermatology', 4, 2, 'Nadia Farouk', 'Practice Manager', 'contact4@ammanclinic.com', '+971504234570', '+971504234570', 'www.ammanclinic.com', 'Competitor B', 'Limited reporting for multi-branch performance', 42, 'Customer', 'James Wright', 'Initial contact made via LinkedIn outreach campaign.'),
('Doha Kids Health', 'Qatar', 'Doha', 'Pediatrics', 9, 3, 'Dr. Hana Saeed', 'Owner', 'contact5@dohaclinic.com', '+971505234571', '+971505234571', 'www.dohaclinic.com', 'Paper records', 'Staff spending hours on manual reminders', 88, 'Lost', 'Layla Hassan', 'Initial contact made via LinkedIn outreach campaign.'),
('Gulf Physio Hub', 'Kuwait', 'Kuwait City', 'Physiotherapy', 5, 4, 'Karim Aziz', 'Clinic Manager', 'contact6@gulfclinic.com', '+971506234572', '+971506234572', 'www.gulfclinic.com', 'Spreadsheets', 'Difficulty tracking doctor schedules', 65, 'New Lead', 'Sarah Chen', 'Initial contact made via LinkedIn outreach campaign.'),
('Manama Vision Institute', 'Bahrain', 'Manama', 'Ophthalmology', 7, 1, 'Dr. Layla Haddad', 'Operations Director', 'contact7@manamaclinic.com', '+971507234573', '+971507234573', 'www.manamaclinic.com', 'Legacy on-prem system', 'No centralized patient records across branches', 47, 'Contacted', 'Ahmed Al-Farsi', 'Initial contact made via LinkedIn outreach campaign.'),
('Muscat Heart Center', 'Oman', 'Muscat', 'Cardiology', 10, 2, 'Omar Khalil', 'Practice Manager', 'contact8@muscatclinic.com', '+971508234574', '+971508234574', 'www.muscatclinic.com', 'None', 'Manual appointment booking causing double bookings', 72, 'Meeting Scheduled', 'Maria Santos', 'Initial contact made via LinkedIn outreach campaign.'),
('Beirut Ortho Care', 'Lebanon', 'Beirut', 'Orthopedics', 6, 3, 'Dr. Yousef Mansour', 'Owner', 'contact9@beirutclinic.com', '+971509234575', '+971509234575', 'www.beirutclinic.com', 'Competitor A', 'Billing errors and delayed insurance claims', 51, 'Demo Completed', 'James Wright', 'Initial contact made via LinkedIn outreach campaign.'),
('Casablanca Aesthetics', 'Morocco', 'Casablanca', 'Aesthetics', 3, 1, 'Nadia Farouk', 'Clinic Manager', 'contact10@casaclinic.com', '+971500234576', '+971500234576', 'www.casaclinic.com', 'Spreadsheets', 'Limited reporting for multi-branch performance', 83, 'Proposal Sent', 'Layla Hassan', 'Initial contact made via LinkedIn outreach campaign.'),
('Jeddah Family Practice', 'Saudi Arabia', 'Jeddah', 'General Practice', 11, 4, 'Dr. Hana Saeed', 'Operations Director', 'contact11@jeddahclinic.com', '+971501234577', '+971501234577', 'www.jeddahclinic.com', 'None', 'Staff spending hours on manual reminders', 39, 'Negotiation', 'Sarah Chen', 'Initial contact made via LinkedIn outreach campaign.'),
('Abu Dhabi Dental Studio', 'United Arab Emirates', 'Abu Dhabi', 'Dental', 5, 2, 'Karim Aziz', 'Practice Manager', 'contact12@abudhabiclinic.com', '+971502234578', '+971502234578', 'www.abudhabiclinic.com', 'Paper records', 'Difficulty tracking doctor schedules', 68, 'Customer', 'Ahmed Al-Farsi', 'Initial contact made via LinkedIn outreach campaign.');

insert into partners (company_name, country, category, contact_person, email, mobile, website, status, notes) values
('MedTech Distributors LLC', 'United Arab Emirates', 'Distributor', 'Rania Boutros', 'partner1@medtech.com', '+971502012345', 'www.medtech.com', 'Active', 'Referral agreement in place, 15% commission on closed deals.'),
('HealthLink Consulting', 'Saudi Arabia', 'Consultant', 'Faisal Al-Rashid', 'partner2@healthlink.com', '+971502012346', 'www.healthlink.com', 'Prospective', 'Referral agreement in place, 15% commission on closed deals.'),
('Cairo Digital Solutions', 'Egypt', 'Reseller', 'Tarek Nassar', 'partner3@cairodigital.com', '+971502012347', 'www.cairodigital.com', 'Active', 'Referral agreement in place, 15% commission on closed deals.'),
('Gulf Referral Network', 'Qatar', 'Referral Partner', 'Dana Qureshi', 'partner4@gulfreferral.com', '+971502012348', 'www.gulfreferral.com', 'Inactive', 'Referral agreement in place, 15% commission on closed deals.'),
('Amman Tech Partners', 'Jordan', 'Technology Partner', 'Bilal Odeh', 'partner5@ammantech.com', '+971502012349', 'www.ammantech.com', 'Active', 'Referral agreement in place, 15% commission on closed deals.'),
('Levant Health Advisors', 'Lebanon', 'Consultant', 'Salim Haddad', 'partner6@levanthealth.com', '+971502012350', 'www.levanthealth.com', 'Prospective', 'Referral agreement in place, 15% commission on closed deals.');

insert into opportunities (clinic_id, expected_plan, monthly_revenue, probability, stage, expected_closing_date, notes)
select id, 'Professional', 1800, 65, 'Proposal Sent', current_date + 14, 'Awaiting response from decision maker after last demo.'
from clinics where clinic_name = 'Al Noor Medical Center' limit 1;

insert into opportunities (clinic_id, expected_plan, monthly_revenue, probability, stage, expected_closing_date, notes)
select id, 'Growth', 900, 40, 'Negotiation', current_date + 21, 'Awaiting response from decision maker after last demo.'
from clinics where clinic_name = 'Emirates Smile Dental' limit 1;

insert into opportunities (clinic_id, expected_plan, monthly_revenue, probability, stage, expected_closing_date, notes)
select id, 'Starter', 500, 85, 'Free Trial', current_date + 7, 'Awaiting response from decision maker after last demo.'
from clinics where clinic_name = 'Nile Family Clinic' limit 1;

insert into opportunities (clinic_id, expected_plan, monthly_revenue, probability, stage, expected_closing_date, notes)
select id, 'Enterprise', 3200, 95, 'Customer', current_date - 5, 'Awaiting response from decision maker after last demo.'
from clinics where clinic_name = 'Amman Skin & Laser' limit 1;

insert into activities (type, related_id, related_type, related_name, activity_date, next_followup, status, notes)
select 'Call', id, 'clinic', clinic_name, current_date - 2, current_date + 3, 'Pending', 'Discussed pricing tiers and onboarding timeline.'
from clinics where clinic_name = 'Al Noor Medical Center' limit 1;

insert into activities (type, related_id, related_type, related_name, activity_date, next_followup, status, notes)
select 'Demo', id, 'clinic', clinic_name, current_date - 5, current_date - 1, 'Overdue', 'Discussed pricing tiers and onboarding timeline.'
from clinics where clinic_name = 'Emirates Smile Dental' limit 1;

insert into activities (type, related_id, related_type, related_name, activity_date, next_followup, status, notes)
select 'WhatsApp', id, 'clinic', clinic_name, current_date - 1, current_date + 6, 'Completed', 'Discussed pricing tiers and onboarding timeline.'
from clinics where clinic_name = 'Nile Family Clinic' limit 1;
