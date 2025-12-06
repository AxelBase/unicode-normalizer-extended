<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Fixing Database Collation Mismatches with Unicode Normalization</title>
  <meta name="description" content="How unnormalized Unicode text causes duplicate records, broken searches, and data corruption — and how to fix it permanently." />
  <meta property="og:title" content="Fixing Database Collation Mismatches with Unicode Normalization" />
  <meta property="og:description" content="How unnormalized Unicode text causes duplicate records, broken searches, and data corruption — and how to fix it permanently." />
  <meta property="og:url" content="{base}/blog/posts/post5" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Database Collation Mismatches</p>
  </div>

  <article class="prose">
    <h1>Fixing Database Collation Mismatches with Unicode Normalization</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>One of the most common sources of production bugs is storing unnormalized Unicode text in databases. A user types résumé using a precomposed é, another pastes resumé with a combining accent. Your database treats them as different strings, resulting in duplicate accounts, missed search results, or failed unique constraints.</p>

    <p>Many developers assume database collations handle this automatically. Most do not. Standard UTF-8 collations in MySQL, PostgreSQL, and SQL Server compare code points, not visual appearance. Only specialized Unicode collations (or explicit normalization) solve the problem.</p>

    <p>The reliable fix is to normalize all text on input using NFC before saving. This guarantees that canonically equivalent strings become identical at the byte level, making standard indexes and unique constraints work correctly.</p>

    <p>Additionally, normalizing on input prevents entire classes of injection-style attacks that rely on homoglyphs or combining marks to bypass validation filters.</p>

    <p>When migrating legacy data, run a one-time normalization pass and add a trigger or application-level hook to keep future inserts clean.</p>

    <p class="italic-note">Normalize early, normalize once, and never worry about invisible duplicates again.</p>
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