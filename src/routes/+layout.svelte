<script lang="ts">
    import '../app.css';
    import { base } from '$app/paths';
    import { slide, fly } from 'svelte/transition';
    import { onMount } from 'svelte';

    // --- Buy Me A Coffee + Bitcoin ---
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

    // --- Dark Mode Logic ---
    let currentTheme = 'light';
    let iconRotation = 0;

    onMount(() => {
        const initialTheme = document.body.getAttribute('data-bs-theme') || 'light';
        currentTheme = initialTheme;
    });

    function toggleTheme() {
        const body = document.body;
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-bs-theme', nextTheme);
        currentTheme = nextTheme;
        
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
                    class="btn bmac-button d-flex align-items-center gap-2 text-white border-0 px-3 py-2 rounded-pill shadow-sm"
                    on:click={toggleDropdown}
                    aria-label="Support options"
                    style="background: var(--color-accent); font-size: 0.92rem;"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
                    </svg>
                    <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div 
                        class="bmac-dropdown glass mt-2" 
                        transition:fly={{ y: -10, duration: 250 }}
                        style="background: var(--glass-bg); border: 1px solid var(--glass-border);"
                    >
                        <a 
                            href="https://buymeacoffee.com/axelbase" 
                            target="_blank" 
                            rel="noopener" 
                            on:click={closeDropdown}
                        >
                            <span class="amount">$3</span> One Coffee
                        </a>
                        <a 
                            href="https://buymeacoffee.com/axelbase" 
                            target="_blank" 
                            rel="noopener" 
                            on:click={closeDropdown}
                        >
                            <span class="amount">$5</span> Two Coffees
                        </a>
                        <a 
                            href="https://buymeacoffee.com/axelbase" 
                            target="_blank" 
                            rel="noopener" 
                            on:click={closeDropdown}
                        >
                            <span class="amount">$10</span> Three Coffees
                        </a>

                        <a
                            href="https://buymeacoffee.com/axelbase"
                            target="_blank"
                            rel="noopener"
                            on:click={closeDropdown}
                            class="custom-amount"
                        >
                            Custom Amount
                        </a>

                        <a
                            href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                            on:click={closeDropdown}
                            class="custom-amount bitcoin-option"
                        >
                            Buy via Crypto (Bitcoin)
                        </a>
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
        <span>© {new Date().getFullYear()} AxelBase Unicode Normalizer</span>
        <div class="d-flex gap-3 mt-2 mt-sm-0">
            <a href="{base}/privacy" class="footer-link">Privacy</a>
            <a href="{base}/terms" class="footer-link">Terms</a>
        </div>
    </div>
</footer>

<style>
    /* ── Reuse & adapt nice styles from File 1 ── */
    .bmac-button {
        background: var(--color-accent);
        transition: all 0.3s ease;
        font-weight: 600;
    }

    .bmac-button:hover {
        background: var(--color-accent-hover);
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(94, 33, 41, 0.28);
    }

    .bmac-dropdown {
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        width: 240px;
        border-radius: 16px;
        overflow: hidden;
        z-index: 1050;
        box-shadow: var(--glass-shadow);
    }

    .bmac-dropdown a {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 20px;
        color: var(--color-text-main);
        text-decoration: none;
        font-size: 0.96rem;
        transition: all 0.2s ease;
    }

    .bmac-dropdown a:hover {
        background: rgba(94, 33, 41, 0.08);
        color: var(--color-accent);
        padding-left: 28px;
    }

    .bmac-dropdown .amount {
        font-weight: 700;
        color: var(--color-accent);
        font-size: 1.1rem;
    }

    .bmac-dropdown .custom-amount {
        font-weight: 600;
        color: var(--color-accent);
        border-top: 1px solid var(--glass-border);
        justify-content: center !important;
        padding: 14px 20px;
    }

    .bitcoin-option {
        color: #f7931a !important;
        font-weight: 700;
    }

    .bitcoin-option:hover {
        background: rgba(249, 166, 38, 0.12) !important;
        color: #f7931a !important;
    }

    /* Keep original File 2 styles for other elements */
    .navbar-brand-logo { height: 32px; width: auto; transition: transform 0.3s ease; }
    .logo-group:hover .navbar-brand-logo { transform: rotate(10deg) scale(1.1); }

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

    .footer-link { color: var(--color-text-muted); }
    .footer-link:hover { color: var(--color-accent); text-decoration: underline; }
</style>