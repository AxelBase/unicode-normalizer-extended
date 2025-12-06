<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>404 – Page Not Found | Unicode Normalizer</title>
  <meta name="description" content="The page you are looking for does not exist. Return to the Unicode Normalizer to continue normalizing text safely in your browser." />
  <meta property="og:title" content="404 – Page Not Found | Unicode Normalizer" />
  <meta property="og:description" content="The page you are looking for does not exist. Return home to keep normalizing Unicode text privately." />
  <meta property="og:url" content="{base}/404" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="container py-5 text-center">
  <div class="my-5">
    <h1 class="display-1 fw-bold text-primary">404</h1>
    <p class="lead fs-3 mb-4">Oops! This page got decomposed and never recomposed.</p>
    <p class="fs-5 text-muted mb-5">
      The page you’re looking for doesn’t exist, was moved, or the URL contains invisible combining marks.
    </p>
  </div>

  <div class="row justify-content-center">
    <div class="col-lg-6">
      <h2 class="h4 fw-semibold mb-4">Where to go now?</h2>
      <div class="d-grid gap-3 mb-5">
        <a href="{base}/" class="btn btn-primary btn-lg">
          Back to Unicode Normalizer
        </a>
        <a href="{base}/blog" class="btn btn-outline-primary">
          Read the Blog
        </a>
        <a href="{base}/privacy" class="btn btn-outline-secondary">
          Privacy Policy
        </a>
        <a href="{base}/terms" class="btn btn-outline-secondary">
          Terms & Conditions
        </a>
      </div>

      <p class="text-muted small italic-note">
        <em>
          “Not all that is invisible is lost — sometimes it’s just waiting to be normalized.”
        </em>
      </p>
    </div>
  </div>
</div>

<style>
  .display-1 {
    font-size: 8rem;
    font-weight: 800;
    letter-spacing: -0.05em;
  }

  @media (max-width: 576px) {
    .display-1 {
      font-size: 5.5rem;
    }
    .lead {
      font-size: 1.4rem;
    }
  }

  .italic-note {
    margin-top: 4rem;
    font-size: 1.1rem;
  }

  .btn-lg {
    padding: 0.75rem 2rem;
    font-size: 1.1rem;
  }
</style>