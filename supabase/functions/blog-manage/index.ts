import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed" }, 405);
  }

  // Auth
  const authHeader = req.headers.get("Authorization");
  const expectedKey = Deno.env.get("BLOG_API_KEY");
  if (!expectedKey) return jsonResponse({ error: "Server misconfigured" }, 500);
  if (!authHeader || authHeader !== `Bearer ${expectedKey}`) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseKey);

  try {
    const body = await req.json();
    const { action } = body;

    if (action === "update") {
      const { id, ...fields } = body;
      if (!id) return jsonResponse({ error: "Missing id" }, 400);

      const allowedFields = [
        "title", "slug", "content", "description", "featured_image",
        "author_name", "author_role", "author_image", "published", "published_at",
      ];
      const updates: Record<string, unknown> = {};
      for (const key of allowedFields) {
        if (key in fields) updates[key] = fields[key];
      }
      // Handle status shorthand
      if ("status" in fields) {
        updates.published = fields.status === "published";
        if (fields.status === "published" && !updates.published_at) {
          updates.published_at = new Date().toISOString();
        }
      }

      if (Object.keys(updates).length === 0) {
        return jsonResponse({ error: "No valid fields to update" }, 400);
      }

      const { data, error } = await supabase
        .from("blog_posts")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ post: data });

    } else if (action === "delete") {
      const { id } = body;
      if (!id) return jsonResponse({ error: "Missing id" }, 400);

      const { error } = await supabase
        .from("blog_posts")
        .delete()
        .eq("id", id);

      if (error) return jsonResponse({ error: error.message }, 500);
      return jsonResponse({ deleted: true });

    } else if (action === "search-image") {
      const { query, upload, post_id } = body;
      if (!query) return jsonResponse({ error: "Missing query" }, 400);

      let imageUrl: string | null = null;
      let source = "";

      // Try Unsplash first
      const unsplashKey = Deno.env.get("UNSPLASH_ACCESS_KEY");
      if (unsplashKey) {
        try {
          const res = await fetch(
            `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
            { headers: { Authorization: `Client-ID ${unsplashKey}` } }
          );
          if (res.ok) {
            const data = await res.json();
            if (data.results?.length > 0) {
              imageUrl = data.results[0].urls.regular;
              source = "unsplash";
            }
          }
        } catch (_) { /* fall through to Pexels */ }
      }

      // Fallback to Pexels
      if (!imageUrl) {
        const pexelsKey = Deno.env.get("PEXELS_API_KEY");
        if (pexelsKey) {
          try {
            const res = await fetch(
              `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
              { headers: { Authorization: pexelsKey } }
            );
            if (res.ok) {
              const data = await res.json();
              if (data.photos?.length > 0) {
                imageUrl = data.photos[0].src.large2x || data.photos[0].src.large;
                source = "pexels";
              }
            }
          } catch (_) { /* no image found */ }
        }
      }

      if (!imageUrl) {
        return jsonResponse({ error: "No image found for query" }, 404);
      }

      // Optionally upload to storage and attach to post
      if (upload) {
        const imgRes = await fetch(imageUrl);
        const arrayBuffer = await imgRes.arrayBuffer();
        const contentType = imgRes.headers.get("content-type") || "image/jpeg";
        const ext = contentType.includes("png") ? "png" : contentType.includes("webp") ? "webp" : "jpg";
        const filename = `${crypto.randomUUID()}.${ext}`;
        const path = `uploads/${filename}`;

        const { error: uploadError } = await supabase.storage
          .from("blog-images")
          .upload(path, arrayBuffer, { contentType, upsert: false });

        if (uploadError) {
          return jsonResponse({ error: uploadError.message }, 500);
        }

        const { data: publicUrlData } = supabase.storage
          .from("blog-images")
          .getPublicUrl(path);

        const storedUrl = publicUrlData.publicUrl;

        // Attach as featured image if post_id provided
        if (post_id) {
          await supabase
            .from("blog_posts")
            .update({ featured_image: storedUrl })
            .eq("id", post_id);
        }

        return jsonResponse({ url: storedUrl, source, path, uploaded: true });
      }

      return jsonResponse({ url: imageUrl, source, uploaded: false });

    } else {
      return jsonResponse({ error: `Unknown action: ${action}` }, 400);
    }
  } catch (err: any) {
    return jsonResponse({ error: err.message }, 500);
  }
});
