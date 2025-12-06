<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Unicode Normalizer</title>
  <meta name="description" content="Terms of use for Unicode Normalizer — a free, open-source, client-side Unicode normalization tool." />
  <meta property="og:title" content="Terms and Conditions | Unicode Normalizer" />
  <meta property="og:description" content="Terms of use for Unicode Normalizer — a free, open-source, client-side Unicode normalization tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>
    <p class="post-meta">Last Updated: December 6, 2025</p>

    <p>By accessing or using <strong>Unicode Normalizer</strong> (the “Service”), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Service.</p>

    <h2>1. Nature of the Service</h2>
    <p>Unicode Normalizer is a **free, open-source, client-side web application** that performs Unicode normalization (NFC, NFD, NFKC, NFKD) entirely in your browser. No data is transmitted to any server.</p>

    <h2>2. License to Use</h2>
    <p>You are granted a worldwide, non-exclusive, royalty-free license to use the Service for personal or commercial purposes, provided you do not:</p>
    <ul>
      <li>Modify, reverse-engineer, or attempt to extract the source code beyond what is publicly available in our GitHub repository.</li>
      <li>Use the Service to process illegal content or violate third-party rights.</li>
      <li>Overload or attempt to impair the functioning of the website.</li>
    </ul>

    <h2>3. No Warranty</h2>
    <p>The Service is provided **“as is”** and **“as available”** without any warranties of any kind, express or implied. We do not guarantee 100% accuracy of normalization results in every edge case, although we rely on the official JavaScript <code>normalize()</code> implementation, which follows the Unicode Standard.</p>

    <h2>4. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, the operators of Unicode Normalizer shall not be liable for any direct, indirect, incidental, special, or consequential damages arising from use or inability to use the Service — even if advised of the possibility of such damages.</p>

    <h2>5. External Links</h2>
    <p>The Service may contain links to external sites (e.g., GitHub, Unicode.org). We are not responsible for the content or privacy practices of those sites.</p>

    <h2>6. Changes to the Service</h2>
    <p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice.</p>

    <h2>7. Governing Law</h2>
    <p>These terms shall be governed by the laws of the Republic of Cyprus, without regard to conflict of law principles.</p>

    <h2>8. Contact</h2>
    <p>For any questions about these Terms, please open an issue on our GitHub repository.</p>

    <p class="italic-note">
      <strong>Thank you for using Unicode Normalizer.</strong><br>
      We built it to make Unicode handling simple, fast, and private.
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
  .prose h2 { margin-top: 2.5rem; border-bottom: 1px solid #eee; padding-bottom: .5rem; }
  .prose p { margin-bottom: 1.2rem; }
  .post-meta { color: #666; font-size: .9rem; margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1rem; }
  .italic-note { font-style: italic; text-align: center; margin-top: 3rem; color: #444; font-size: 1.1rem; }
</style>