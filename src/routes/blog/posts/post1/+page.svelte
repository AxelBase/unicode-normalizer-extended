<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Understanding Unicode Normalization Forms: NFC vs NFD vs NFKC vs NFKD</title>
  <meta name="description" content="Complete guide to the four Unicode normalization forms, how they work, and when to use each one in real applications." />
  <meta property="og:title" content="Understanding Unicode Normalization Forms: NFC vs NFD vs NFKC vs NFKD" />
  <meta property="og:description" content="Complete guide to the four Unicode normalization forms, how they work, and when to use each one in real applications." />
  <meta property="og:url" content="{base}/blog/posts/post1" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Understanding Unicode Normalization Forms</p>
  </div>

  <article class="prose">
    <h1>Understanding Unicode Normalization Forms: NFC vs NFD vs NFKC vs NFKD</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Unicode normalization is the process of transforming text transformation into a standard form so that equivalent strings become identical. There are four official normalization forms defined by the Unicode Consortium: NFC, NFD, NFKC, and NFKD. Each serves a specific purpose depending on your use case.</p>

    <p>NFC (Normalization Form C – Canonical Composition) is the most commonly recommended form. It first decomposes characters into their base and combining marks, then recomposes them where possible. The word “café” is stored as a single precomposed é character. This form preserves visual appearance while ensuring canonical equivalence.</p>

    <p>NFD (Normalization Form D – Canonical Decomposition) fully decomposes characters. The same word “café” becomes c-a-f-e followed by a separate combining acute accent. This form is useful when you need to process combining marks individually, such as in searching or collation.</p>

    <p>NFKC and NFKD are compatibility normalization forms. They go beyond canonical equivalence and convert compatibility characters into their standard equivalents. For example, the ligature ﬁ becomes two separate characters f and i, Roman numerals Ⅻ become XII, and the ohm symbol Ω becomes the Greek letter Omega Ω. NFKC applies composition after compatibility conversion, while NFKD leaves characters decomposed.</p>

    <p>Choosing the right form depends on your application. NFC is ideal for storage and display when visual fidelity matters. NFD helps with text analysis and searching. NFKC/NFKD are essential when you need maximum compatibility with legacy systems or plain ASCII environments.</p>

    <p>Understanding these differences prevents subtle bugs like duplicate database entries, broken searches, or failed string comparisons that appear identical to users but differ in underlying representation.</p>

    <p class="italic-note">Always normalize consistently — preferably on input — to avoid silent data inconsistencies.</p>
  </article>
</div>

<style>
  /* Same styling as example — paste exactly */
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