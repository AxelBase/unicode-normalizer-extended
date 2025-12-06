<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Why “café” ≠ “café” — Canonical Equivalence Explained</title>
  <meta name="description" content="Learn why visually identical strings can be different in Unicode and how canonical equivalence affects string comparison, search, and data integrity." />
  <meta property="og:title" content="Why “café” ≠ “café” — Canonical Equivalence Explained" />
  <meta property="og:description" content="Learn why visually identical strings can be different in Unicode and how canonical equivalence affects string comparison, search, and data integrity." />
  <meta property="og:url" content="{base}/blog/posts/post2" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Why “café” ≠ “café”</p>
  </div>

  <article class="prose">
    <h1>Why “café” ≠ “café” — Canonical Equivalence Explained</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>In Unicode, the same visible text can be represented in multiple ways. The word café can be stored either as a single precomposed character é (U+00E9) or as two characters: e (U+0065) followed by a combining acute accent (U+0301). These two representations are visually identical but byte-different.</p>

    <p>This phenomenon is called canonical equivalence. Two strings are canonically equivalent if they have the same visual appearance and linguistic meaning, even if their underlying code points differ. Unfortunately, most programming languages treat these as different strings by default, leading to serious bugs.</p>

    <p>Common real-world problems include users being unable to log in because their email was stored with decomposed characters, search functions failing to find matches, duplicate entries in databases, and broken URL parameters. These issues appear randomly and are extremely hard to debug without understanding normalization.</p>

    <p>The solution is Unicode normalization. When you apply NFC or NFD consistently, canonically equivalent strings become identical at the byte level. NFC is generally preferred because it uses fewer code points and matches what most users expect to see.</p>

    <p>Best practice is to normalize all user input on the server side immediately upon receipt. This ensures that “café”, “café”, and any other equivalent form are stored as one canonical representation, eliminating an entire class of comparison bugs.</p>

    <p class="italic-note">Never trust raw user input — always normalize early and consistently.</p>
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