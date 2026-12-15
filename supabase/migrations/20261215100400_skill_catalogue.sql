-- The starting skill list. Admins can extend it in the application.

insert into public.categories (name, slug) values
  ('Programming', 'programming'),
  ('Design', 'design'),
  ('Video and Photo', 'video-and-photo'),
  ('Marketing', 'marketing'),
  ('Data and AI', 'data-and-ai'),
  ('Languages', 'languages'),
  ('Music and Arts', 'music-and-arts'),
  ('Academics and Career', 'academics-and-career');

insert into public.skills (category_id, name, slug)
select c.id, s.name, s.slug
from (values
  ('programming', 'Python Programming', 'python-programming'),
  ('programming', 'JavaScript', 'javascript'),
  ('programming', 'Web Development', 'web-development'),
  ('programming', 'React', 'react'),
  ('programming', 'Java', 'java'),
  ('programming', 'C++', 'cpp'),
  ('programming', 'Mobile App Development', 'mobile-app-development'),
  ('programming', 'SQL and Databases', 'sql-and-databases'),
  ('design', 'Graphic Designing', 'graphic-designing'),
  ('design', 'UI/UX Design', 'ui-ux-design'),
  ('design', 'Logo Design', 'logo-design'),
  ('design', '3D Modelling', '3d-modelling'),
  ('design', 'Presentation Design', 'presentation-design'),
  ('video-and-photo', 'Video Editing', 'video-editing'),
  ('video-and-photo', 'Photography', 'photography'),
  ('video-and-photo', 'Photo Editing', 'photo-editing'),
  ('video-and-photo', 'Motion Graphics', 'motion-graphics'),
  ('marketing', 'Digital Marketing', 'digital-marketing'),
  ('marketing', 'Social Media Management', 'social-media-management'),
  ('marketing', 'Content Writing', 'content-writing'),
  ('marketing', 'SEO', 'seo'),
  ('data-and-ai', 'Data Analysis', 'data-analysis'),
  ('data-and-ai', 'Machine Learning', 'machine-learning'),
  ('data-and-ai', 'Excel', 'excel'),
  ('data-and-ai', 'Prompt Engineering', 'prompt-engineering'),
  ('languages', 'English Speaking', 'english-speaking'),
  ('languages', 'Arabic', 'arabic'),
  ('languages', 'Chinese', 'chinese'),
  ('languages', 'German', 'german'),
  ('music-and-arts', 'Guitar', 'guitar'),
  ('music-and-arts', 'Calligraphy', 'calligraphy'),
  ('music-and-arts', 'Sketching', 'sketching'),
  ('academics-and-career', 'Public Speaking', 'public-speaking'),
  ('academics-and-career', 'Mathematics', 'mathematics'),
  ('academics-and-career', 'CV Writing', 'cv-writing'),
  ('academics-and-career', 'Research Writing', 'research-writing')
) as s (category_slug, name, slug)
join public.categories c on c.slug = s.category_slug;
