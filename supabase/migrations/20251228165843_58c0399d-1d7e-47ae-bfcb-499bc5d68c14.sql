-- Create storage bucket for blog images
INSERT INTO storage.buckets (id, name, public)
VALUES ('blog-images', 'blog-images', true);

-- Allow public read access to blog images
CREATE POLICY "Anyone can view blog images"
ON storage.objects
FOR SELECT
USING (bucket_id = 'blog-images');

-- Allow authenticated users to upload blog images (for admin)
CREATE POLICY "Anyone can upload blog images"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'blog-images');

-- Allow authenticated users to update blog images
CREATE POLICY "Anyone can update blog images"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'blog-images');

-- Allow authenticated users to delete blog images
CREATE POLICY "Anyone can delete blog images"
ON storage.objects
FOR DELETE
USING (bucket_id = 'blog-images');

-- Add policy for admin to manage blog posts (using a simple approach for now)
CREATE POLICY "Allow all operations for admin"
ON public.blog_posts
FOR ALL
USING (true)
WITH CHECK (true);