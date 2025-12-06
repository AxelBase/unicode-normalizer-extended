<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Best Practices: When to Normalize on Input vs Output</title>
  <meta name="description" content="Should you normalize text when saving or when reading? Real-world recommendations for APIs, forms, search, and storage." />
  <meta property="og:title" content="Best Practices: When to Normalize on Input vs Output" />
  <meta property="og:description" content="Should you normalize text when saving or when reading? Real-world recommendations for APIs, forms, search, and storage." />
  <meta property="og:url" content="{base}/blog/posts/post7" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>When to Normalize</p>
  </div>

  <article class="prose">
    <h1>Best Practices: When to Normalize on Input vs Output</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>The golden rule of Unicode normalization is: normalize as early as possible, ideally on input, and store only one canonical form. This prevents an entire universe of comparison and duplication bugs.</p>

    <p>Normalize on input when dealing with user forms, file uploads, API payloads, or any external data source. Convert to NFC immediately and reject or log non-normalized input if strictness is required.</p>

    <p>For search indexes and full-text engines, NFKC is often better because it removes compatibility variants and improves recall. Some systems normalize queries instead of documents — both work if consistent.</p>

    <p>Normalize on output only when you must preserve the exact byte representation (rare). Examples include digital signatures or systems that treat decomposition as meaningful.</p>

    <p>In practice: normalize to NFC (or NFKC for search). Out: serve exactly what is stored. This pattern is used by Wikipedia, major social platforms, and most modern web applications.</p>

    <p>Never store both forms unless you have a very specific reason — it doubles your bug surface.</p>

    <p class="italic-note">Normalize early, normalize once, sleep well.</p>
  </article>
</div>

<style>
  .post-layout { max-width: 800px; padding: 2rem 1rem 4rem; margin: 0 auto; }
  .breadcrumbs { display: flex; align-items: center; gap: .5rem; margin-bottom: 1.5rem; font-size: .9rem; color: #666; }
  .breadcrumbs a { color: #0066cc; }
  .breadcrumbs a:hover { text-decoration: underline; }
  .prose { line-height: 1.8; }
  .prose h1 { font-size: 2.5rem; margin-bottom: .5rem; color: #1a1a1a; }
  .prose p { margin-bottom: 1.2rem; }
  .post-meta { color: #666; font-size: .9rem; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
  .italic-note { font-style: italic; text-align: center; margin-top: 3rem; color: #555; }
</style>