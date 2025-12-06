<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Compatibility Normalization (NFKC/NFKD): Ligatures, Roman Numerals, and More</title>
  <meta name="description" content="When and why to use NFKC and NFKD to convert compatibility characters like ﬁ, Ⅻ, Ω, ㎏ into plain ASCII equivalents." />
  <meta property="og:title" content="Compatibility Normalization (NFKC/NFKD): Ligatures, Roman Numerals, and More" />
  <meta property="og:description" content="When and why to use NFKC and NFKD to convert compatibility characters like ﬁ, Ⅻ, Ω, ㎏ into plain ASCII equivalents." />
  <meta property="og:url" content="{base}/blog/posts/post4" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Compatibility Normalization</p>
  </div>

  <article class="prose">
    <h1>Compatibility Normalization (NFKC/NFKD): Ligatures, Roman Numerals, and More</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>While NFC and NFD deal only with canonical equivalence, NFKC and NFKD go further by handling compatibility equivalence. Compatibility characters are those that exist mainly for round-trip compatibility with older character sets but are visually or semantically identical to other standard characters.</p>

    <p>Classic examples include typographic ligatures such as ﬁ, ﬂ, ﬃ, ﬄ, and ﬅ. These are single glyphs but represent multiple letters. Similarly, Roman numerals Ⅻ, Ⅷ, or circled numbers ⑳ are compatibility characters that map to plain ASCII sequences like XII, VIII, and 20.</p>

    <p>NFKC first applies compatibility decomposition (turning ﬁ into f+i), then recomposes where possible. NFKD performs only the compatibility decomposition without recomposition, resulting in fully expanded text.</p>

    <p>This makes NFKC/NFKD invaluable when you need maximum interoperability with systems that expect plain ASCII. Search indexes, URLs, filenames, database keys, and data exchange formats often require compatibility normalization to avoid invisible differences.</p>

    <p>Use NFKC when you want readable output with minimal character count. Use NFKD when performing text analysis, tokenization, or when you need the most exploded form possible.</p>

    <p class="italic-note">Use compatibility forms sparingly — only when you must guarantee ASCII compatibility or remove stylistic variants.</p>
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