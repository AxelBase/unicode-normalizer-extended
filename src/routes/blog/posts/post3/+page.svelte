<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Hangul Decomposition: From Syllables to Jamo and Back</title>
  <meta name="description" content="How Korean Hangul syllables are decomposed into individual jamo during NFD normalization and recomposed in NFC — with practical examples." />
  <meta property="og:title" content="Hangul Decomposition: From Syllables to Jamo and Back" />
  <meta property="og:description" content="How Korean Hangul syllables are decomposed into individual jamo during NFD normalization and recomposed in NFC — with practical examples." />
  <meta property="og:url" content="{base}/blog/posts/post3" />
  <meta property="og:type" content="article" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/blog">Blog</a>
    <span>/</span>
    <p>Hangul Decomposition</p>
  </div>

  <article class="prose">
    <h1>Hangul Decomposition: From Syllables to Jamo and Back</h1>
    <p class="post-meta">Published: December 6, 2025</p>

    <p>Korean Hangul presents one of the most dramatic examples of Unicode normalization in action. Modern Hangul syllables like 한 (U+D55C) are actually composed from individual jamo letters: ᄒ (initial consonant), ᅡ (vowel), ᆫ (final consonant).</p>

    <p>When you apply NFD to a Korean syllable, it is completely decomposed into its constituent jamo. The single character 한 becomes three separate characters: ᄒ ᅡ ᆫ. This increases the string length from 1 to 3 characters. When you apply NFC, these jamo are recomposed back into the original syllable.</p>

    <p>This behavior is intentional and part of the Unicode standard. It allows consistent processing of Korean text regardless of whether users type precomposed syllables or individual jamo sequences.</p>

    <p>This has important implications for Korean text processing. Search engines and databases that do not normalize Korean text may fail to match queries typed with different input methods. Normalizing to NFC ensures maximum compatibility and correct search results.</p>

    <p>The same principle applies to other languages with combining characters, but Hangul shows the effect most clearly due to the large number of precomposed syllables in Unicode.</p>

    <p class="italic-note">For Korean applications, always normalize to NFC — it’s the expected form for storage and display.</p>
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