<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Character-by-Character Diff View: Seeing the Invisible</title>
  <meta name="description" content="Why a hex code-point diff table is essential for debugging Unicode issues and how it reveals differences invisible to the human eye." />
  <meta property="og:title" content="Character-by-Character Diff View: Seeing the Invisible" />
  <meta property="og:description" content="Why a hex code-point diff table is essential for debugging Unicode issues and how it reveals differences invisible to the human eye." />
  <meta property="og:url" content="{base}/blog/posts/post6" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Character Diff View</p>
  </div>

  <article class="prose">
    <h1>Character-by-Character Diff View: Seeing the Invisible</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Many Unicode problems are literally invisible. Two strings that look identical can differ in length, code points, or both. A human eye cannot tell café from café apart at a glance, yet they behave differently in code.</p>

    <p>This is why the character-by-character diff table with hex code points exists. It converts every glyph into its actual Unicode code point (U+00E9 vs U+0065 U+0301) and highlights differences instantly.</p>

    <p>Developers use this view to verify that normalization is working, to spot hidden combining marks, to catch zero-width characters, and to debug why a string comparison unexpectedly fails.</p>

    <p>The table also helps when dealing with compatibility characters. Seeing ﬁ (U+FB01) become f (U+0066) + i (U+0069) makes the transformation concrete and trustworthy.</p>

    <p>Whenever you’re unsure whether two pieces of text are truly identical, the hex diff view removes all ambiguity.</p>

    <p class="italic-note">When in doubt, check the hex — it never lies.</p>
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