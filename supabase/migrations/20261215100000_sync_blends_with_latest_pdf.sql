-- Make the tea-blend catalogue match Mini_Greens_Company_30_Tea_Blendslatest.pdf (source of truth).
-- Updates names, prices and ingredients; adds the 2 missing blends; HIDES (does not delete) every other
-- tea product so past orders, carts and subscriptions keep working. Review, then run.

update public.products set name='Immunity Shield', price=299, ingredients=ARRAY['Mint','Broccoli microgreens','Guava leaves']::text[], is_available=true where slug='immunity-shield';
update public.products set name='Herbal Defence', price=199, ingredients=ARRAY['Panikoorka','Guava leaves']::text[], is_available=true where slug='herbal-defence';
update public.products set name='Daily Immunity Glow', price=299, ingredients=ARRAY['Mint','Lemon leaves','Broccoli microgreens']::text[], is_available=true where slug='daily-immunity-glow';
update public.products set name='Green Vitality', price=249, ingredients=ARRAY['Sarvasugandhi','Sunflower microgreens']::text[], is_available=true where slug='green-vitality';
update public.products set name='Nature''s Wellness', price=299, ingredients=ARRAY['Panikoorka','Lemon leaves','Guava leaves']::text[], is_available=true where slug='natures-wellness';
update public.products set name='Green Defence Plus', price=199, ingredients=ARRAY['Mint','Broccoli microgreens']::text[], is_available=true where slug='green-defence-plus';
update public.products set name='Throat Comfort', price=149, ingredients=ARRAY['Panikoorka','Mint']::text[], is_available=true where slug='throat-comfort';
update public.products set name='Herbal Breathe', price=199, ingredients=ARRAY['Sarvasugandhi','Lemon leaves']::text[], is_available=true where slug='herbal-breath';
update public.products set name='Fresh Throat', price=99, ingredients=ARRAY['Mint','Guava leaves']::text[], is_available=true where slug='fresh-throat';
update public.products set name='Seasonal Comfort', price=149, ingredients=ARRAY['Panikoorka','Guava leaves','Mint']::text[], is_available=true where slug='seasonal-comfort';
update public.products set name='Winter Wellness', price=149, ingredients=ARRAY['Sarvasugandhi','Bay leaves']::text[], is_available=true where slug='winter-wellness';
update public.products set name='Stress Less', price=149, ingredients=ARRAY['Mint','Sunflower microgreens']::text[], is_available=true where slug='stress-less';
update public.products set name='Mindful Moments', price=149, ingredients=ARRAY['Sarvasugandhi','Lemon leaves']::text[], is_available=true where slug='mindful-moments';
update public.products set name='Calm & Fresh', price=299, ingredients=ARRAY['Mint','Guava leaves','Sunflower microgreens']::text[], is_available=true where slug='calm-fresh';
update public.products set name='Peaceful Pause', price=149, ingredients=ARRAY['Panikoorka','Mint','Lemon leaves']::text[], is_available=true where slug='peaceful-pause';
update public.products set name='Evening Harmony', price=99, ingredients=ARRAY['Sarvasugandhi','Bay leaves']::text[], is_available=true where slug='evening-harmony';
update public.products set name='Daily Green Nutrition', price=299, ingredients=ARRAY['Mint','Broccoli microgreens','Sunflower microgreens']::text[], is_available=true where slug='daily-green-nutrition';
update public.products set name='Green Energy', price=249, ingredients=ARRAY['Panikoorka','Arugula microgreens']::text[], is_available=true where slug='green-energy';
update public.products set name='Everyday Greens', price=199, ingredients=ARRAY['Mint','Sunflower microgreens','Guava leaves']::text[], is_available=true where slug='everyday-greens';
update public.products set name='Super Green Fusion', price=299, ingredients=ARRAY['Sarvasugandhi','Broccoli microgreens','Lemon leaves']::text[], is_available=true where slug='super-green-fusion';
update public.products set name='Green Balance', price=299, ingredients=ARRAY['Mint','Arugula microgreens','Sunflower microgreens']::text[], is_available=true where slug='green-balance';
update public.products set name='Techies Favourite', price=249, ingredients=ARRAY['Mint','Broccoli microgreens','Lemon leaves']::text[], is_available=true where slug='techies-favourite';
update public.products set name='Senior Wellness', price=199, ingredients=ARRAY['Panikoorka','Sunflower microgreens']::text[], is_available=true where slug='senior-wellness';
update public.products set name='Travel Buddy', price=99, ingredients=ARRAY['Mint','Lemon leaves']::text[], is_available=true where slug='travel-buddy';
update public.products set name='Women''s Wellness', price=199, ingredients=ARRAY['Sarvasugandhi','Guava leaves','Mint']::text[], is_available=true where slug='womens-wellness';
update public.products set name='After Meal Refresh', price=99, ingredients=ARRAY['Mint','Bay leaves']::text[], is_available=true where slug='after-meal-refresh';
update public.products set name='Morning Awakening', price=199, ingredients=ARRAY['Panikoorka','Lemon leaves','Mint']::text[], is_available=true where slug='morning-awakening';
update public.products set name='Active Lifestyle', price=149, ingredients=ARRAY['Sarvasugandhi','Arugula microgreens']::text[], is_available=true where slug='active-lifestyle';
update public.products set name='Digestive Freshness', price=149, ingredients=ARRAY['Mint','Lemon leaves','Bay leaves']::text[], is_available=true where slug='digestive-freshness';
update public.products set name='Family Green Care', price=299, ingredients=ARRAY['Panikoorka','Broccoli microgreens','Sunflower microgreens']::text[], is_available=true where slug='family-green-care';
update public.products set name='Active Greens', price=299, ingredients=ARRAY['Panikoorka','Broccoli microgreens','Sunflower microgreens']::text[], is_available=true where slug='active-green';
update public.products set name='Pre-Workout Freshness', price=149, ingredients=ARRAY['Mint','Lemon leaves']::text[], is_available=true where slug='pre-workout-freshness';
update public.products set name='Daily Fitness Balance', price=249, ingredients=ARRAY['Panikoorka','Arugula microgreens','Mint']::text[], is_available=true where slug='daily-fitness-balance';
insert into public.products (slug,name,description,price,category_id,unit,weight,nutrition,benefits,ingredients,storage,is_featured,is_seasonal,is_best_seller,rating,review_count,tags,stock,is_available,created_at)
values ('workout-refresh','Workout Refresh','mint, arugula microgreens, lemon leaves.',249,(select id from public.categories where slug='tea-blends'),'box','10 sachets',
 jsonb_build_object('calories',2,'protein','0g','carbs','0g','fat','0g','fiber','0g','vitamins',ARRAY[]::text[]),
 ARRAY['Fitness & Active Lifestyle','Naturally caffeine-free']::text[],ARRAY['Mint','Arugula microgreens','Lemon leaves']::text[],'Store in a cool, dry place.',false,false,false,0,0,
 ARRAY['tea','blend','fitness-active-lifestyle','caffeine-free']::text[],100,true,now())
on conflict (slug) do nothing;
insert into public.products (slug,name,description,price,category_id,unit,weight,nutrition,benefits,ingredients,storage,is_featured,is_seasonal,is_best_seller,rating,review_count,tags,stock,is_available,created_at)
values ('post-workout-green-reset','Post-Workout Green Reset','Sarvasugandhi, broccoli microgreens, sunflower microgreens.',349,(select id from public.categories where slug='tea-blends'),'box','10 sachets',
 jsonb_build_object('calories',2,'protein','0g','carbs','0g','fat','0g','fiber','0g','vitamins',ARRAY[]::text[]),
 ARRAY['Fitness & Active Lifestyle','Naturally caffeine-free']::text[],ARRAY['Sarvasugandhi','Broccoli microgreens','Sunflower microgreens']::text[],'Store in a cool, dry place.',false,false,false,0,0,
 ARRAY['tea','blend','fitness-active-lifestyle','caffeine-free']::text[],100,true,now())
on conflict (slug) do nothing;
update public.products set is_available=false, is_featured=false, is_best_seller=false where category_id=(select id from public.categories where slug='tea-blends') and slug not in ('immunity-shield','herbal-defence','daily-immunity-glow','green-vitality','natures-wellness','green-defence-plus','throat-comfort','herbal-breath','fresh-throat','seasonal-comfort','winter-wellness','stress-less','mindful-moments','calm-fresh','peaceful-pause','evening-harmony','daily-green-nutrition','green-energy','everyday-greens','super-green-fusion','green-balance','techies-favourite','senior-wellness','travel-buddy','womens-wellness','after-meal-refresh','morning-awakening','active-lifestyle','digestive-freshness','family-green-care','active-green','pre-workout-freshness','daily-fitness-balance','workout-refresh','post-workout-green-reset');
