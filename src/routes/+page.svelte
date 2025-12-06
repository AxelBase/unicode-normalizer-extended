<script lang="ts">
	import { base } from '$app/paths';
	import { fade, fly, slide } from 'svelte/transition';
	
	// --- Normalization Logic ---
	import type { NormalizationForm } from '$lib/normalizer';
	import { normalizeText, getDiffTable } from '$lib/normalizer'; 
	
	let inputText: string = '';
	let selectedForm: NormalizationForm = 'NFC';
	let showDiff: boolean = false;
	
	$: normalized = inputText ? normalizeText(inputText, selectedForm) : '';
	$: diff = inputText ? getDiffTable(inputText, normalized) : [];
	$: normalizedHex = Array.from(normalized).map(c => 'U+' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');
	$: inputHex = Array.from(inputText).map(c => 'U+' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')).join(' ');

	async function copy(text: string) {
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			const el = document.createElement('textarea');
			el.value = text;
			document.body.appendChild(el);
			el.select();
			document.execCommand('copy');
			document.body.removeChild(el);
		}
	}

	function copyAll() {
		const lines = [
			`NFC: ${normalizeText(inputText, 'NFC')}`,
			`NFD: ${normalizeText(inputText, 'NFD')}`,
			`NFKC: ${normalizeText(inputText, 'NFKC')}`,
			`NFKD: ${normalizeText(inputText, 'NFKD')}`
		].join('\n');
		copy(lines);
	}
</script>

<div class="container py-5 mt-5">
	
	<div class="text-center mb-5" in:fade={{ duration: 1000, delay: 200 }}>
		<h1 class="display-4 fw-bold mb-2" style="color: var(--color-accent);">Unicode Normalizer</h1>
		<p class="lead text-muted">NFC • NFD • NFKC • NFKD — 100% Client-Side</p>
	</div>

	<div class="glass-card p-4 p-md-5 mb-5" in:fly={{ y: 50, duration: 800 }}>
		<div class="row g-4">
			
			<div class="col-lg-6">
				<label for="input-text" class="form-label fw-bold ps-2">Input Text</label>
				<textarea
					id="input-text"
					class="form-control"
					rows="8"
					bind:value={inputText}
					placeholder="Paste text here..."
				></textarea>
				<div class="d-flex justify-content-between align-items-center mt-2 px-2">
					<small class="text-muted">Length: {inputText.length}</small>
					<button class="btn btn-sm btn-outline-primary rounded-pill" on:click={() => copy(inputText)}>
						<i class="bi bi-clipboard me-1"></i> Copy Input
					</button>
				</div>
				{#if inputText}
					<div class="mt-2 px-2 text-muted small text-truncate font-monospace" title={inputHex}>
						Hex: {inputHex}
					</div>
				{/if}
			</div>

			<div class="col-lg-6">
				<div class="d-flex justify-content-between align-items-center mb-2">
					<label for="output-text" class="form-label fw-bold ps-2 mb-0">Output</label>
					
					<div class="btn-group btn-group-sm theme-radio-group shadow-sm" role="group">
						{#each ['NFC', 'NFD', 'NFKC', 'NFKD'] as form}
							<input type="radio" class="btn-check" name="norm" id={form} bind:group={selectedForm} value={form} />
							<label class="btn btn-sm rounded-pill {selectedForm === form ? 'btn-primary' : 'text-muted'}" for={form} style="border:none;">
								{form}
							</label>
						{/each}
					</div>
				</div>

				<textarea
					id="output-text"
					class="form-control"
					rows="8"
					readonly
					value={normalized}
					placeholder="Result appears here..."
				></textarea>

				<div class="d-flex justify-content-between align-items-center mt-2 px-2">
					<small class="text-muted">Length: {normalized.length}</small>
					<div class="d-flex gap-2">
						<button class="btn btn-sm btn-primary rounded-pill" on:click={() => copy(normalized)} disabled={!normalized}>
							<i class="bi bi-clipboard-check me-1"></i> Copy
						</button>
						<button class="btn btn-sm btn-outline-secondary rounded-pill" on:click={copyAll} disabled={!inputText}>
							Copy All
						</button>
					</div>
				</div>
				{#if normalized}
					<div class="mt-2 px-2 text-muted small text-truncate font-monospace" title={normalizedHex}>
						Hex: {normalizedHex}
					</div>
				{/if}
			</div>
		</div>

		<div class="d-flex justify-content-between align-items-center mt-4 border-top pt-4" style="border-color: var(--glass-border) !important;">
			<div class="form-check form-switch ps-5">
				<input class="form-check-input" type="checkbox" id="diff" bind:checked={showDiff} style="cursor: pointer;">
				<label class="form-check-label fw-bold user-select-none" for="diff" style="cursor: pointer;">Show Differences</label>
			</div>
			<button class="btn btn-outline-danger px-4" on:click={() => inputText = ''}>
				<i class="bi bi-trash3 me-1"></i> Clear
			</button>
		</div>
	</div>

	{#if showDiff && diff.length > 0}
		<div class="glass-card p-4 mb-5" transition:slide>
			<h4 class="mb-3" style="color: var(--color-accent);">Difference Analysis</h4>
			<div class="table-responsive">
				<table class="table table-hover align-middle mb-0" style="background: transparent;">
					<thead style="border-bottom: 2px solid var(--glass-border);">
						<tr>
							<th scope="col">#</th>
							<th scope="col">Original</th>
							<th scope="col">Hex</th>
							<th scope="col" class="text-center">Status</th>
							<th scope="col">Normalized</th>
							<th scope="col">Hex</th>
						</tr>
					</thead>
					<tbody>
						{#each diff as row}
							<tr class={row.isDifferent ? 'fw-bold' : 'text-muted'} style="border-bottom: 1px solid var(--glass-border);">
								<td>{row.position}</td>
								<td class="font-monospace">{row.originalChar}</td>
								<td class="small font-monospace">{row.originalCode ? 'U+' + row.originalCode : ''}</td>
								<td class="text-center">
									{#if row.isDifferent}
										<span class="badge rounded-pill bg-warning text-dark">Changed</span>
									{:else}
										<span class="opacity-25">=</span>
									{/if}
								</td>
								<td class="font-monospace">{row.normalizedChar}</td>
								<td class="small font-monospace">{row.normalizedCode ? 'U+' + row.normalizedCode : ''}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</div>
	{/if}

<!-- ABOUT -->
<section id="about" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-lg-10 glass-card p-4 p-md-5">
    <h2 class="mb-4">About Unicode Normalizer</h2>
    <p class="lead text-muted mb-4">
      A fast, private, zero-data-collection web tool that instantly normalizes any Unicode text to NFC, NFD, NFKC, or NFKD — entirely in your browser.
    </p>
    <p>
      Unicode defines over 149,000 characters, and many of them can be represented in multiple equivalent ways. For example, “café” can be stored as a single precomposed é (U+00E9) or as e + combining acute accent (U+0065 U+0301). These forms are canonically equivalent — they look identical — but most programming languages treat them as different strings. This causes silent bugs in searches, database queries, authentication, and text comparison.
    </p>
    <p>
      Unicode Normalizer solves this by giving you instant access to all four official normalization forms defined by the Unicode Consortium:
    </p>
    <ul class="list-unstyled ms-4">
      <li class="mb-2"><strong>NFC</strong> – Canonical composition (recommended for storage & display)</li>
      <li class="mb-2"><strong>NFD</strong> – Canonical decomposition (great for searching & collation)</li>
      <li class="mb-2"><strong>NFKC / NFKD</strong> – Compatibility forms that also convert ligatures (ﬁ, ﬂ), circled numbers, Roman numerals, and full-width characters into plain ASCII equivalents</li>
    </ul>
    <p>
      Unlike every other online normalizer, <strong>your text never leaves your device</strong>. We do not use servers, analytics, cookies (except optional theme), or logging of any kind. All processing uses the official JavaScript <code>String.prototype.normalize()</code> method, which implements the latest Unicode Standard.
    </p>
    <p>
      Whether you’re a developer fixing collation bugs, a data engineer cleaning imports, a linguist studying combining marks, or just curious about invisible characters — this tool gives you immediate, trustworthy results with complete privacy.
    </p>
    <p class="italic-note mt-4 text-center">
      <em>Normalize early. Normalize once. Sleep well.</em>
    </p>
  </div>
</section>

<!-- HOW TO USE -->
<section id="how-to" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-lg-10 glass-card p-4 p-md-5">
    <h2 class="mb-4">How to Use Unicode Normalizer</h2>
    <p class="lead text-muted mb-4">Four simple steps — no registration, no upload, no data sent.</p>

    <ol class="list-group list-group-numbered list-group-flush bg-transparent fs-5">
      <li class="list-group-item bg-transparent border-0 py-3">
        <strong>Paste or type</strong> any text into the large input box on the left. You can paste thousands of characters, entire documents, or even binary-looking data — everything is processed instantly.
      </li>
      <li class="list-group-item bg-transparent border-0 py-3">
        <strong>Choose a normalization form</strong> using the radio buttons: NFC (default), NFD, NFKC, or NFKD. The output updates in real time as you switch.
      </li>
      <li class="list-group-item bg-transparent border-0 py-3">
        <strong>Toggle “Show character-by-character differences”</strong> to see a full hex code-point table comparing original vs normalized text. Differences are highlighted in yellow — perfect for debugging invisible issues.
      </li>
      <li class="list-group-item bg-transparent border-0 py-3">
        <strong>Copy the result</strong> with one click:
        <br>• <em>Copy Input</em> — original text
        <br>• <em>Copy Active</em> — currently selected form
        <br>• <em>Copy All Four</em> — NFC + NFD + NFKC + NFKD in one go
      </li>
    </ol>

    <div class="alert alert-info mt-4" role="alert">
      <strong>Pro tip:</strong> Use the <strong>Copy All Four</strong> button when preparing migration scripts or documentation — you’ll have every variant ready instantly.
    </div>

    <p class="mt-4">
      The tool works offline once loaded (add to home screen for PWA experience) and supports every modern browser on desktop and mobile.
    </p>
  </div>
</section>

<!-- FAQ -->
<section id="faq" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-lg-10 glass-card p-4 p-md-5">
    <h2 class="mb-4">Frequently Asked Questions</h2>

    <div class="accordion" id="faqAccordion">

      <div class="accordion-item mb-3 border-0 glass rounded-3 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed glass rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
            Is my text sent to a server?
          </button>
        </h2>
        <div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body text-muted">
            <strong>No. Never.</strong> All normalization happens 100% in your browser using native JavaScript. We have no servers that receive your data, no logging, and no analytics.
          </div>
        </div>
      </div>

      <div class="accordion-item mb-3 border-0 glass rounded-3 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed glass rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
            Which normalization form should I use?
          </button>
        </h2>
        <div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body text-muted">
            • <strong>NFC</strong> → recommended for storage and display (fewest characters)<br>
            • <strong>NFD</strong> → best for searching and collation<br>
            • <strong>NFKC/NFKD</strong> → when you need plain ASCII compatibility (ligatures, Roman numerals, full-width chars)
          </div>
        </div>
      </div>

      <div class="accordion-item mb-3 border-0 glass rounded-3 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed glass rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
            Why do some characters look the same after normalization?
          </button>
        </h2>
        <div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body text-muted">
            Because your font renders combining marks perfectly. Turn on “Show Differences” — the hex table will reveal the actual changes even when they’re visually invisible.
          </div>
        </div>
      </div>

      <div class="accordion-item mb-3 border-0 glass rounded-3 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed glass rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
            Can I use this commercially or in production pipelines?
          </button>
        </h2>
        <div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body text-muted">
            Absolutely! The tool is open-source (MIT license) and the algorithm is the official Unicode standard. Many teams use it for data cleaning, ETL jobs, and pre-commit hooks.
          </div>
        </div>
      </div>

      <div class="accordion-item mb-3 border-0 glass rounded-3 overflow-hidden">
        <h2 class="accordion-header">
          <button class="accordion-button collapsed glass rounded-3" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
            Does it work offline?
          </button>
        </h2>
        <div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
          <div class="accordion-body text-muted">
            Yes! After the first visit, the site works as a full Progressive Web App. Click “Add to Home Screen” on mobile or “Install” on desktop for offline access forever.
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
</div>

<style>
	.scroll-margin-offset {
		scroll-margin-top: 140px;
	}
	
	/* Adjust table colors for dark mode context via transparency */
	table {
		--bs-table-bg: transparent;
		--bs-table-color: var(--color-text-main);
	}
</style>