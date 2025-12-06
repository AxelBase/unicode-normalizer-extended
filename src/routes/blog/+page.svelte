<script lang="ts">
	import { base } from '$app/paths';

	const posts = [
		{
			href: '/blog/posts/post1',
			title: 'Understanding Unicode Normalization Forms: NFC vs NFD vs NFKC vs NFKD',
			description: 'Deep dive into the four canonical Unicode normalization forms, their rules, and when each should be used in text processing.'
		},
		{
			href: '/blog/posts/post2',
			title: 'Why “café” ≠ “café” — Canonical Equivalence Explained',
			description: 'How visually identical strings can have different byte representations in Unicode and why normalization solves real-world bugs.'
		},
		{
			href: '/blog/posts/post3',
			title: 'Hangul Decomposition: From Syllables to Jamo and Back',
			description: 'Explore how Korean text is decomposed in NFD and recomposed in NFC — with live examples and code point breakdowns.'
		},
		{
			href: '/blog/posts/post4',
			title: 'Compatibility Normalization (NFKC/NFKD): Ligatures, Roman Numerals, and More',
			description: 'When and why you should use NFKC/NFKD to convert ﬁ, Ⅻ, Ω, ㎏ into plain ASCII-compatible characters.'
		},
		{
			href: '/blog/posts/post5',
			title: 'Fixing Database Collation Mismatches with Unicode Normalization',
			description: 'How improper normalization causes duplicate entries, broken searches, and silent data corruption — and how to prevent it.'
		},
		{
			href: '/blog/posts/post6',
			title: 'Character-by-Character Diff View: Seeing the Invisible',
			description: 'Technical breakdown of how the hex diff table works and why it’s essential for debugging normalization issues.'
		},
		{
			href: '/blog/posts/post7',
			title: 'Best Practices: When to Normalize on Input vs Output',
			description: 'Should you normalize on save, on read, or both? Real-world recommendations for APIs, forms, search indexes, and file processing.'
		}
	];
</script>

<svelte:head>
	<title>Blog | Unicode Normalizer Insights</title>
	<meta
		name="description"
		content="Technical deep dives, best practices, and real-world use cases for Unicode NFC/NFD/NFKC/NFKD normalization."
	/>
</svelte:head>

<div class="container blog-index py-5" style="padding-top: 50px !important;">
	<header class="blog-header text-center mb-5" style="padding: 50px">
		<h1 class="display-4 fw-bold mb-2" style="color: var(--color-accent);">Unicode Normalizer Blog</h1>
		<p class="subtitle lead text-muted">
			In-depth articles about Unicode normalization, canonical equivalence, compatibility forms, and practical solutions to common text encoding problems.
		</p>
	</header>

	<div class="posts-grid">
		{#each posts as post}
			<a
				href="{base}{post.href}"
				class="post-card glass-card h-100 text-decoration-none d-block p-4"
			>
				<div class="card-body d-flex flex-column p-0">
					<h2 class="post-title h5 fw-bold" style="color: var(--color-accent);">{post.title}</h2>
					<p class="post-description text-muted flex-grow-1 small">{post.description}</p>
					<span class="read-more fw-medium mt-auto" style="color: var(--color-accent-hover);">Read Article →</span>
				</div>
			</a>
		{/each}
	</div>
</div>

<style>
	/* Ensures the container starts below the floating navbar */
	.blog-index {
		min-height: 80vh;
	}

	.blog-header h1 {
		/* Adjusted H1 to match theme standard */
		font-size: 2.8rem;
		font-weight: 700;
	}

	.subtitle {
		font-size: 1.15rem;
		max-width: 720px;
		margin: 0 auto;
		/* Using global text muted color */
	}

	.posts-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 2rem;
	}

	.post-card {
		/* Removed hardcoded white bg and shadow, relying on glass-card class */
		border-radius: var(--radius-lg, 24px) !important;
		/* The glass-card class in app.css handles transition, transform, and shadow on hover */
	}

	.post-title {
		line-height: 1.4;
		margin-bottom: 0.8rem;
		color: var(--color-text-main); /* Ensure title color adapts */
	}
	
	.post-card:hover .post-title {
		color: var(--color-accent-hover);
	}

	.post-description {
		line-height: 1.5;
		color: var(--color-text-muted); /* Ensure description color adapts */
	}

	.read-more {
		font-size: 0.95rem;
		/* Color is set inline with var(--color-accent-hover) for emphasis */
	}
</style>