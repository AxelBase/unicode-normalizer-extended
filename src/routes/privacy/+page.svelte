<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Unicode Normalizer</title>
  <meta name="description" content="Unicode Normalizer collects zero personal data. Everything runs 100% in your browser — no servers, no tracking, no logs, or cookies." />
  <meta property="og:title" content="Privacy Policy | Unicode Normalizer" />
  <meta property="og:description" content="Unicode Normalizer collects zero personal data. Everything runs 100% in your browser — no servers, no tracking, no logs, or cookies." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>
    <p class="post-meta">Effective Date: December 6, 2025</p>

    <p>Welcome to <strong>Unicode Normalizer</strong>, a completely client-side web tool that normalizes Unicode text to NFC, NFD, NFKC, or NFKD directly in your browser.</p>

    <p><strong>We collect absolutely no personal data.</strong> No IP addresses, no browser fingerprints, no text you paste, no analytics, no cookies, no localStorage (except optional dark-mode preference), and no server communication whatsoever.</p>

    <p>All normalization, comparison, and copying happens **exclusively on your device** using native JavaScript <code>String.prototype.normalize()</code> method. Your input never leaves your computer and is never transmitted anywhere.</p>

    <p><strong>No tracking or analytics</strong> — We do not use Google Analytics, Plausible, Umami, or any third-party service that could monitor usage. There are no pixels, beacons, or marketing scripts.</p>

    <p><strong>No cookies or persistent storage</strong> — The only possible localStorage entry is a single boolean for light/dark theme preference. It is optional and never sent anywhere.</p>

    <p><strong>No cloud processing</strong> — Unlike many online text tools, Unicode Normalizer does not upload your text to any server for processing. This makes it safe for sensitive, confidential, or classified content.</p>

    <p><strong>Third-party resources</strong> — The site loads Bootstrap 5 from jsDelivr CDN for styling and performance. These requests contain only the file path and standard browser headers — no personal data is included. jsDelivr does not set cookies or track users when used this way.</p>

    <p><strong>Children’s privacy</strong> — The tool is safe and appropriate for all ages. Since no data is collected, we fully comply with COPPA and similar regulations by default.</p>

    <p><strong>International compliance</strong> — Because we collect zero data, the service inherently complies with GDPR, CCPA, LGPD, and all other privacy regulations worldwide.</p>

    <p><strong>Changes to this policy</strong> — If we ever change our privacy practices (extremely unlikely), we will update this page and change the Effective Date above.</p>

    <p class="italic-note">
      <strong>Your text stays yours — always.</strong><br>
      By using Unicode Normalizer you can be 100% confident that nothing you type is seen by anyone else.
    </p>
  </article>
</div>

<style>
  .post-layout { max-width: 800px; padding: 2rem 1rem 4rem; margin: 0 auto; }
  .breadcrumbs { display: flex; align-items: center; gap: .5rem; margin-bottom: 1.5rem; font-size: .9rem; color: #666; }
  .breadcrumbs a { color: #0066cc; text-decoration: none; }
  .breadcrumbs a:hover { text-decoration: underline; }
  .prose { line-height: 1.8; }
  .prose h1 { font-size: 2.5rem; margin-bottom: .5rem; color: #1a1a1a; }
  .prose p { margin-bottom: 1.2rem; }
  .post-meta { color: #666; font-size: .9rem; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
  .italic-note { font-style: italic; text-align: center; margin-top: 3rem; color: #444; font-size: 1.1rem; }
</style>