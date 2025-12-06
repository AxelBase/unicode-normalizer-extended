<script lang="ts">
	import '../app.css';
	import { base } from '$app/paths';
	import { slide } from 'svelte/transition';
	import { onMount } from 'svelte';

	// --- Buy Me A Coffee Logic ---
	const paypalUsername = 'AxelLab427'; // Update this
	const donationAmounts = [1, 3, 5, 10];
	let isDropdownOpen = false;

	function toggleDropdown() {
		isDropdownOpen = !isDropdownOpen;
	}

	function closeDropdown() {
		isDropdownOpen = false;
	}

	function clickOutside(node: HTMLElement) {
		const handleClick = (event: MouseEvent) => {
			if (node && !node.contains(event.target as Node)) {
				node.dispatchEvent(new CustomEvent('click_outside'));
			}
		};
		document.addEventListener('click', handleClick, true);
		return {
			destroy() {
				document.removeEventListener('click', handleClick, true);
			}
		};
	}

	// --- Dark Mode Logic Fix ---
	let currentTheme = 'light';
	let iconRotation = 0;
	
	onMount(() => {
		// Initialize theme from body attribute set in app.html
		const initialTheme = document.body.getAttribute('data-bs-theme') || 'light';
		currentTheme = initialTheme;
	});

	function toggleTheme() {
		const body = document.body;
		const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
		
		body.setAttribute('data-bs-theme', nextTheme);
		currentTheme = nextTheme;
		
		// Simple rotation for visual flair every time it's clicked
		iconRotation += 360;
	}
</script>

<header class="fixed-top p-3 w-100" style="pointer-events: none; z-index: 1040;">
	<nav
		class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm"
		style="pointer-events: auto; max-width: 1200px;"
	>
		<div class="d-flex align-items-center gap-3">
			<a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
				<div class="logo-wrapper">
					<img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-brand-logo" />
				</div>
				<span class="fw-bold fs-5 tracking-tight" style="color: var(--color-accent);">AxelBase</span>
			</a>
		</div>

		<ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
			<li class="nav-item"><a class="nav-link-custom" href="{base}/">Home</a></li>
			<li class="nav-item"><a class="nav-link-custom" href="{base}/#about">About</a></li>
			<li class="nav-item"><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
			<li class="nav-item"><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
			<li class="nav-item ms-1"><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
		</ul>

		<div class="d-flex align-items-center gap-2">
			<div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
				<button
					class="btn btn-coffee d-flex align-items-center gap-2"
					on:click={toggleDropdown}
					aria-label="Buy me a coffee"
				>
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="coffee-icon">
						<path d="M2,21H20V19H2M20,8H18V5H20M20,3H4V13A4,4 0 0,0 8,17H14A4,4 0 0,0 18,13V10H20A2,2 0 0,0 22,8V5C22,3.89 21.1,3 20,3Z"/>
					</svg>
					<span class="d-none d-sm-inline">Donate</span>
				</button>

				{#if isDropdownOpen}
					<div class="dropdown-menu-custom glass" transition:slide={{ duration: 300 }}>
						<div class="d-flex flex-column gap-1">
							{#each donationAmounts as amount}
								<a
									href="https://paypal.me/{paypalUsername}/{amount}"
									target="_blank"
									rel="noopener noreferrer"
									on:click={closeDropdown}
									class="donation-link"
								>
									${amount}
								</a>
							{/each}
						</div>
					</div>
				{/if}
			</div>

			<button
				class="btn btn-theme-toggle d-flex align-items-center justify-content-center"
				on:click={toggleTheme}
				aria-label="Toggle Dark Mode"
			>
				<i 
					class="bi fs-5"
					class:bi-sun-fill={currentTheme === 'light'}
					class:bi-moon-stars-fill={currentTheme === 'dark'}
					style="transition: transform 0.5s ease; transform: rotate({iconRotation}deg);"
				></i>
			</button>
		</div>
	</nav>
</header>

<main>
	<slot />
</main>

<footer class="position-relative glass border-top py-3 mt-auto" style="z-index: 1030;">
	<div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center small text-muted">
		<span>&copy; {new Date().getFullYear()} AxelBase Unicode Normalizer</span>
		<div class="d-flex gap-3 mt-2 mt-sm-0">
			<a href="{base}/privacy" class="footer-link">Privacy</a>
			<a href="{base}/terms" class="footer-link">Terms</a>
		</div>
	</div>
</footer>

<style>
	/* Logo & Brand */
	.navbar-brand-logo { height: 32px; width: auto; transition: transform 0.3s ease; }
	.logo-group:hover .navbar-brand-logo { transform: rotate(10deg) scale(1.1); }

	/* Nav Links */
	.nav-link-custom {
		position: relative;
		padding: 0.5rem 0.8rem;
		color: var(--color-text-muted);
		font-weight: 600;
		transition: color 0.3s;
	}
	.nav-link-custom::after {
		content: '';
		position: absolute;
		width: 0;
		height: 3px;
		bottom: 2px;
		left: 50%;
		background-color: var(--color-accent);
		transition: all 0.3s ease-in-out;
		transform: translateX(-50%);
		border-radius: 2px;
	}
	.nav-link-custom:hover { color: var(--color-accent); }
	.nav-link-custom:hover::after { width: 60%; }

	/* Coffee Button */
	.btn-coffee {
		background: #FFDD57;
		color: #5E2129;
		font-weight: 700;
		border: none;
		padding: 0.4rem 1rem;
		box-shadow: 0 4px 10px rgba(255,221,87,0.3);
		font-size: 0.9rem;
	}
	.btn-coffee:hover {
		background: #ffe54c;
		transform: translateY(-2px);
		box-shadow: 0 6px 15px rgba(255,221,87,0.5) !important;
	}
	.coffee-icon { width: 18px; height: 18px; }

	/* Theme Toggle Button */
	.btn-theme-toggle {
		width: 40px;
		height: 40px;
		border: 1px solid var(--glass-border);
		background: rgba(255,255,255,0.2);
		color: var(--color-text-main);
		border-radius: 50%;
		transition: all 0.3s ease;
	}
	.btn-theme-toggle:hover {
		background: var(--color-accent);
		color: white;
		transform: rotate(15deg);
	}
	
	/* Dropdown */
	.dropdown-menu-custom {
		position: absolute;
		top: 120%;
		right: 0;
		min-width: 100px;
		padding: 0.5rem;
		border-radius: 16px;
		z-index: 1050;
		display: flex;
		flex-direction: column;
	}
	.donation-link {
		display: block;
		padding: 8px;
		text-align: center;
		border-radius: 10px;
		font-weight: bold;
		color: var(--color-accent);
		background: rgba(255,255,255,0.4);
		margin-bottom: 2px;
		transition: transform 0.2s, background 0.2s;
	}
	.donation-link:hover {
		background: white;
		transform: scale(1.05);
	}

	/* Footer Links */
	.footer-link { color: var(--color-text-muted); }
	.footer-link:hover { color: var(--color-accent); text-decoration: underline; }
</style>