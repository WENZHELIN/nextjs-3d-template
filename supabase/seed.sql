-- Seed data for development
-- This file is optional and provides sample data for testing

-- Insert default site settings
insert into site_settings (key, value) values
  ('general', '{
    "siteName": "3D Portfolio",
    "siteDescription": "A showcase of 3D web experiences built with React Three Fiber",
    "socialLinks": {
      "github": "https://github.com",
      "twitter": "https://twitter.com"
    }
  }'::jsonb)
on conflict (key) do nothing;

-- Note: Works and models should be created through the admin interface
-- or by authenticated users. Sample data would require a valid user_id.
