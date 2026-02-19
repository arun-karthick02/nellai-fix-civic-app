-- Create storage bucket for complaint images
INSERT INTO storage.buckets (id, name, public)
VALUES ('complaint-images', 'complaint-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to upload images
CREATE POLICY "Anyone can upload complaint images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'complaint-images');

-- Allow anyone to view complaint images
CREATE POLICY "Anyone can view complaint images" ON storage.objects
  FOR SELECT USING (bucket_id = 'complaint-images');
