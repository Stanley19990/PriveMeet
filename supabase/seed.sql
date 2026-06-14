delete from public.gift_catalog
where name in (
  'Virtual Rose Bouquet',
  'Premium Chocolate Box',
  'Fresh Flower Delivery',
  'Luxury Perfume Set',
  'Champagne And Strawberries',
  'Spa Day Package',
  'Private Dinner Experience',
  'Concierge Surprise Gift',
  'Designer Jewelry Box',
  'Private Chef Tasting',
  'Luxury Watch Consultation',
  'Weekend Resort Escape',
  'Handwritten Concierge Letter',
  'Artisan Coffee Collection',
  'Fine Wine Delivery',
  'Wellness Retreat Day'
);

insert into public.gift_catalog (
  name,
  description,
  category,
  price,
  currency,
  image_url,
  is_premium,
  requires_delivery,
  active
) values
  (
    'Virtual Rose Bouquet',
    'A beautiful digital bouquet to show thoughtful interest.',
    'digital',
    0,
    'USD',
    'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80',
    false,
    false,
    true
  ),
  (
    'Premium Chocolate Box',
    'Luxury Belgian chocolates prepared for elegant delivery.',
    'real_world',
    45,
    'USD',
    'https://images.unsplash.com/photo-1548907040-4d42b3b4f5b3?auto=format&fit=crop&w=900&q=80',
    false,
    true,
    true
  ),
  (
    'Fresh Flower Delivery',
    'Same-day delivery of premium fresh flowers.',
    'real_world',
    75,
    'USD',
    'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=900&q=80',
    false,
    true,
    true
  ),
  (
    'Luxury Perfume Set',
    'Exclusive fragrance collection from premium designers.',
    'luxury',
    120,
    'USD',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Champagne And Strawberries',
    'Champagne with fresh strawberries for a refined celebration.',
    'luxury',
    150,
    'USD',
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Spa Day Package',
    'A full-day luxury spa experience at a premium location.',
    'experience',
    200,
    'USD',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Private Dinner Experience',
    'Private fine-dining experience for two.',
    'experience',
    500,
    'USD',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Concierge Surprise Gift',
    'PrivMeet concierge selects a tasteful gift based on budget and occasion.',
    'concierge',
    250,
    'USD',
    'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Designer Jewelry Box',
    'A refined jewelry gift selected from approved luxury partners.',
    'luxury',
    300,
    'USD',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Private Chef Tasting',
    'A private chef tasting experience arranged by concierge.',
    'experience',
    650,
    'USD',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Luxury Watch Consultation',
    'A private appointment with a luxury watch specialist.',
    'concierge',
    180,
    'USD',
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Weekend Resort Escape',
    'Concierge-assisted weekend resort booking for two.',
    'experience',
    950,
    'USD',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Handwritten Concierge Letter',
    'A polished handwritten note prepared and delivered with discretion.',
    'digital',
    25,
    'USD',
    'https://images.unsplash.com/photo-1517971071642-34a2d3ecc9cd?auto=format&fit=crop&w=900&q=80',
    false,
    false,
    true
  ),
  (
    'Artisan Coffee Collection',
    'Small-batch coffee selection for a thoughtful morning gift.',
    'real_world',
    60,
    'USD',
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=80',
    false,
    true,
    true
  ),
  (
    'Fine Wine Delivery',
    'A curated bottle from a premium wine partner.',
    'luxury',
    220,
    'USD',
    'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  ),
  (
    'Wellness Retreat Day',
    'A calm wellness experience with massage, sauna, and refreshment.',
    'experience',
    280,
    'USD',
    'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
    true,
    true,
    true
  )
on conflict do nothing;

delete from public.elite_events
where title in (
  'Elite Wine Tasting Evening',
  'VIP Yacht Party',
  'Art Gallery Opening And Mixer',
  'Michelin Star Dining Experience',
  'Luxury Networking Night',
  'Private Founder Dinner',
  'Premium Members Event Planning Session'
);

insert into public.elite_events (
  title,
  description,
  city,
  venue,
  starts_at,
  ends_at,
  price,
  currency,
  capacity,
  requires_verification,
  minimum_membership,
  status,
  image_url
) values
  (
    'Elite Wine Tasting Evening',
    'An exclusive wine tasting event featuring rare vintages and curated introductions.',
    'New York',
    'The Ritz-Carlton, Manhattan',
    now() + interval '14 days',
    now() + interval '14 days 3 hours',
    150,
    'USD',
    30,
    true,
    'premium',
    'published',
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'VIP Yacht Party',
    'A private sunset yacht experience with premium cocktails, dining, and selected members.',
    'Miami',
    'Miami Beach Marina',
    now() + interval '21 days',
    now() + interval '21 days 4 hours',
    300,
    'USD',
    50,
    true,
    'vip',
    'published',
    'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Art Gallery Opening And Mixer',
    'Discover contemporary art while connecting with cultured singles.',
    'London',
    'Mayfair Private Gallery',
    now() + interval '10 days',
    now() + interval '10 days 2 hours',
    0,
    'USD',
    40,
    false,
    'free',
    'published',
    'https://images.unsplash.com/photo-1545987796-200677ee1011?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Michelin Star Dining Experience',
    'An intimate dinner at a premium restaurant with a curated guest list.',
    'Paris',
    'Private Dining Room',
    now() + interval '30 days',
    now() + interval '30 days 3 hours',
    250,
    'USD',
    20,
    true,
    'premium',
    'published',
    'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Luxury Networking Night',
    'A high-trust evening for founders, executives, creatives, and refined singles.',
    'Dubai',
    'Downtown Private Lounge',
    now() + interval '18 days',
    now() + interval '18 days 3 hours',
    100,
    'USD',
    60,
    true,
    'premium',
    'published',
    'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Private Founder Dinner',
    'A limited-table dinner for entrepreneurs, investors, and ambitious singles.',
    'San Francisco',
    'Private Members Club',
    now() + interval '24 days',
    now() + interval '24 days 3 hours',
    220,
    'USD',
    18,
    true,
    'premium',
    'published',
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80'
  )
on conflict do nothing;
