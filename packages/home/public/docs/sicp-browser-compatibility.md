# Cross-browser execution audit

The 119 book examples and 257 proposed exercise solutions are checked in the real TP components. Each result records the expected and displayed values, source digest, browser version and measured execution duration. Chromium and Firefox use Playwright; Safari uses Apple's safaridriver, **not Playwright WebKit**.

Only current-source records count as verified. A single complete campaign also requires all records to belong to its recorded run. Newer targeted records replace older records only in this combined report; complete Safari campaign files remain unchanged. The Current results column shows coverage even when checks were completed across multiple runs; their individual timings remain available below. Example statuses distinguish exact results, equivalent Scheme printing or printed numerical precision, supplied exercise results, and the intentional contradiction in the book. These accepted differences are not hidden failures. Solution demonstration results must match exactly; this does not prove every solution for all possible inputs.

Run time measures the component's actual Run action through completion, including engine/project loading when applicable. The complete playground execution queue is awaited. Total check time also includes document/component setup. Safari navigates to the book page for each example; the Playwright checks retain the page between examples from the same section. This particularly affects total check times. Timings depend on this machine and browser, and are observations rather than benchmarks.

| Browser | Set | Current results | Accepted | Unexpected failures | Single run for latest records | Total campaign (s) | Median Run (s) | Longest Run (s) |
| --- | --- | ---: | ---: | ---: | --- | ---: | ---: | ---: |
| Chromium | Examples | 119/119 | 119 | 0 | no | — | 0.304 | 16.388 |
| Chromium | Solutions | 257/257 | 257 | 0 | yes | 1039.847 | 0.456 | 217.458 |
| Firefox | Examples | 119/119 | 119 | 0 | yes | 492.975 | 0.444 | 32.260 |
| Firefox | Solutions | 257/257 | 257 | 0 | yes | 2079.302 | 0.760 | 444.746 |
| Safari | Examples | 119/119 | 119 | 0 | no | — | 3.458 | 33.487 |
| Safari | Solutions | 257/257 | 257 | 0 | no | — | 0.751 | 243.692 |

Safari setup: Native Safari WebDriver completed all 119 examples and 257 solutions. Additional isolated checks of 5.23 and 5.52 passed. Checked: 2026-11-23T13:19:20.827Z. No Safari compatibility claim is made for unexecuted cases.

Firefox first-attempt incident: the initial campaign completed 118 examples before example-119 remained CPU-bound beyond the intended deadline. That run was interrupted; the verifier now enforces a wall-clock limit. Its original records are retained in browser-verification-interrupted-firefox.json. The tables below show the latest recorded checks, including any subsequent retry. No execution time is claimed for the interrupted calculation.


### Safari timing observations

Some total check durations greatly exceed the Run duration reported inside the browser. These raw observations are retained below. macOS power-transition records now establish that the machine slept during these checks. The original successful functional results remain valid, but their interrupted durations must not be used as uninterrupted execution measurements. Raising the Safari window alone does not prevent idle sleep.

The verifier now holds a temporary process-scoped idle-sleep assertion, releases it on completion, records host scheduling gaps and times every WebDriver command. Each HTTP command has its own host-side deadline, including navigation and session setup; a stalled driver aborts the remaining checks instead of being reused. No permanent system setting or Scheme program is changed.

The isolated follow-up checks used the same sources and returned the same expected results. They did not overwrite the complete campaign.

| Exercise | Campaign Run (s) | Campaign total (s) | Isolated Run (s) | Isolated total (s) | Isolated result |
| --- | ---: | ---: | ---: | ---: | --- |
| 5.23 | 88.521 | 1350.604 | 9.218 | 9.686 | passed |
| 5.50 | 678.555 | 2581.904 | — | — | not repeated |
| 5.52 | 64.870 | 150.603 | 7.995 | 8.158 | passed |


### Diagnosed interruptions and follow-up checks

| Exercise | Recorded host sleep (s) | New Run (s) | New total (s) | Result | Idle-sleep prevention |
| --- | ---: | ---: | ---: | --- | --- |
| 5.23 | 1267.000 | 8.996 | 9.256 | passed | active |
| 5.50 | 1913.000 | 243.692 | 243.861 | passed | active |
| 5.52 | 83.000 | 8.999 | 9.267 | passed | active |

Sleep intervals are clipped to each recorded check and derived only from actual macOS Sleep/Wake/DarkWake transitions, not scheduled wake requests. Browser Run and host time use different clocks; the observed differences are not expected to match sleep intervals to the millisecond. Full original campaign records are preserved separately from targeted follow-up checks.

### Firefox execution monitoring and final-section regression

The same source/query succeeds in a fresh page and is also used by example-115. The full-traversal failure was reproduced while the Mac remained awake. A Firefox profile of the slowdown found minor garbage collection in 4,326 of the last 4,497 main-thread samples (96.2%). Over that 45-second interval, 8,090 minor collections spent 43.192 seconds collecting, including **42.774 seconds in MarkDebugger**. This localizes the excessive cost to debugger bookkeeping during the allocation-heavy Scheme execution.

The former verifier kept a long asynchronous debugger evaluation pending while awaiting the component's Run method. The corrected verifier schedules the component's actual Run click handler in a separate task, returns from that debugger evaluation immediately, and checks completion with short reads polled from Node. It retains a host-side deadline, source/query checks and comparison with the book. This also supports examples nested inside collapsed exercise statements. It invokes Run exactly once; it does not substitute a result or simplify a program. Completion reads use the same 180-second budget as Run instead of the default 30-second locator timeout: examples 92, 98 and 99 legitimately exceed 30 seconds. Their targeted follow-up results are included in the downloadable evidence.

The compiler-append and native-source-loader experiments were not reliable fixes and were reverted. **All 119 Scheme programs, their queries, the expected results and the tp-scheme runtime remain unchanged.** Their diagnostic records are kept separate from the current checks. The current full Firefox campaign and repeat checks below use the published source files.

#### Same-page repeat checks

Current-source regression. The seven examples in the compilation section were executed twice consecutively in the same page and live interpreter instances: 14/14 accepted. Each source/query was checked against the book. The separate 119-example campaign below establishes full-traversal coverage; the repeat test alone would not suffice. The reproduced full-traversal timeout and subsequent campaign results are retained separately.


## TP Books button and reading history

0/12 scenarios passed. These are targeted navigation checks, separate from the Scheme execution campaigns.

The test opens the Foreword, scrolls its reading panel to 1,400 px, activates the TP Books toolbar link and waits for the collection's introduction. One browser Back action must restore the complete SICP URL and the reading position. Each browser is checked both after a direct launch with `pnpm dev:sicp` and in the book embedded in TP Books, with and without the heading fragment `#foreword`.

The anchor is at the top of the page: returning to it instead of the saved 1,400 px would fail. The tolerance is less than 3 px; recorded values are shown below. Chromium and Firefox additionally check that wheel scrolling remains possible after restoration. Safari also checks that reading can continue: after confirming restoration for one second, it sends a native WebDriver wheel action and records the new position. A temporary 1 px element is then appended to the rendered content to trigger a later layout change. The position must stay at the newly chosen location, within 3 px, rather than returning to the saved position. The temporary element is removed after the check. Each Safari scenario uses a fresh WebDriver session: reused sessions had reported a completed wheel command without delivering any wheel event, so those attempts are not treated as successful scrolling checks. Safari is Apple's native browser, not Playwright WebKit; its test activates the actual link with `click()` and uses WebDriver's Back command.

- Chromium: version 151.0.7922.34; checked 2026-11-23T22:16:45.185Z; 4/4 cases recorded; book source hashes have changed.
- Firefox: version 153.0; checked 2026-11-23T22:17:06.143Z; 4/4 cases recorded; book source hashes have changed.
- Safari (native): version 26.6.2; checked 2026-11-23T22:20:45.754Z; 4/4 cases recorded; book source hashes have changed.

| Browser | Launch | URL fragment | TP Books reached | Before (px) | After Back (px) | Result |
| --- | --- | --- | --- | ---: | ---: | --- |
| Chromium | Direct (dev:sicp) | none | yes | 1400 | 1400 | stale |
| Chromium | Direct (dev:sicp) | #foreword | yes | 1400 | 1400 | stale |
| Chromium | From TP Books | none | yes | 1400 | 1400 | stale |
| Chromium | From TP Books | #foreword | yes | 1400 | 1400 | stale |
| Firefox | Direct (dev:sicp) | none | yes | 1400 | 1400 | stale |
| Firefox | Direct (dev:sicp) | #foreword | yes | 1400 | 1400 | stale |
| Firefox | From TP Books | none | yes | 1400 | 1400 | stale |
| Firefox | From TP Books | #foreword | yes | 1400 | 1400 | stale |
| Safari (native) | Direct (dev:sicp) | none | yes | 1400 | 1400 | stale |
| Safari (native) | Direct (dev:sicp) | #foreword | yes | 1400 | 1400 | stale |
| Safari (native) | From TP Books | none | yes | 1400 | 1400 | stale |
| Safari (native) | From TP Books | #foreword | yes | 1400 | 1400 | stale |

An earlier Safari evidence-collection run completed 3/4 cases before WebDriver lost its window (no such window). That interrupted record is retained in the download; the table above uses the subsequent recorded run and does not infer a result for the interrupted case.



### Safari: scrolling after Back

| Launch | URL fragment | After Back (px) | After wheel input (px) | After later layout change (px) | Continued reading |
| --- | --- | ---: | ---: | ---: | --- |
| Direct (dev:sicp) | none | 1400 | 1870 | 1870 | stale |
| Direct (dev:sicp) | #foreword | 1400 | 1870 | 1870 | stale |
| From TP Books | none | 1400 | 1870 | 1870 | stale |
| From TP Books | #foreword | 1400 | 1870 | 1870 | stale |

This uses native wheel input after Back, not a synthetic wheel event or a programmatic change of scroll position. The fixed initial reading position is test setup only. A return to the original 1,400 px after the wheel gesture or layout change fails the check.

### Corrections and scope

The original root-relative toolbar link opened SICP itself in standalone development. The collection is now served at `/tp-books/` on that same development server, independently of its chosen port. In the integrated site, the toolbar returns to the parent collection directory, preserving a deployment prefix.

Browser Back originally restored the URL but lost the reading panel's scroll position when the document was reloaded. The multi-pages component now saves that position in the existing history entry before leaving, without adding an extra entry. The former SICP helper and TP Books bootstrap have been removed: neither site installs a separate restoration handler. Restoration waits for asynchronous rendering and yields immediately to reader input. An explicit scroll-restoration signal stops initial fragment tracking, so an anchor cannot pull the reader back to the heading.

These checks cover this toolbar round trip on the Foreword at a fixed reading position. They do not establish restoration for every book page, changed viewport size, open exercise editor or arbitrary interactive state. The saved hashes cover the book's navigation script, both entry HTML files, the navbar, and the common component's history utilities, Markdown shell and built entry point; the complete records and test methods are included in the downloadable report below. Earlier execution campaigns are preserved and have not been rerun by these navigation checks.

### Reproduce the navigation checks

From `packages/home`, with both sites running, use their actual addresses:

`SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history`

For Safari, enable remote automation and start safaridriver, then run:

`SAFARI_DRIVER_URL=http://127.0.0.1:4445 SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history:safari`

Run `pnpm --filter @tp/book-home prepare:docs` to republish the recorded results. Generating the audit alone does not execute the checks.


## Repeated Back and Forward between SICP and TP Books

0/84 Back/Forward transitions passed. Twelve scenarios cover Chromium, Firefox and native Safari, direct SICP development and the integrated book, with and without the Foreword anchor. Each scenario stays in the same browser tab and history: three Back/Forward cycles followed by a final Back (four Back and three Forward actions).

The comparison checks the complete URL, including its anchor, and the latest reading position on **both** sites. SICP positions progress through 1,400, 1,700, 1,100 and 1,900 px; TP Books positions through 120, 220 and 160 px. These changes ensure that an old saved position cannot accidentally pass a later check. Positions are set programmatically after a synthetic wheel event cancels restoration; this is deterministic test setup, not evidence of native wheel delivery. Browser Back and Forward commands perform the actual navigation. Each measurement waits for restoration and checks again after 600 ms, with a tolerance below 3 px. Safari uses Apple's safaridriver, not Playwright WebKit, with a fresh session per scenario but no session reset between its seven transitions. Native wheel resumption is tested separately in the preceding section.

| Browser | Version | Launch | SICP anchor | Back | Forward | Result |
| --- | --- | --- | --- | ---: | ---: | --- |
| chromium | 151.0.7922.34 | standalone | none | 4/4 | 3/3 | stale |
| chromium | 151.0.7922.34 | standalone | #foreword | 4/4 | 3/3 | stale |
| chromium | 151.0.7922.34 | integrated | none | 4/4 | 3/3 | stale |
| chromium | 151.0.7922.34 | integrated | #foreword | 4/4 | 3/3 | stale |
| firefox | 153.0 | standalone | none | 4/4 | 3/3 | stale |
| firefox | 153.0 | standalone | #foreword | 4/4 | 3/3 | stale |
| firefox | 153.0 | integrated | none | 4/4 | 3/3 | stale |
| firefox | 153.0 | integrated | #foreword | 4/4 | 3/3 | stale |
| safari | 26.6.2 | standalone | none | 4/4 | 3/3 | stale |
| safari | 26.6.2 | standalone | #foreword | 4/4 | 3/3 | stale |
| safari | 26.6.2 | integrated | none | 4/4 | 3/3 | stale |
| safari | 26.6.2 | integrated | #foreword | 4/4 | 3/3 | stale |

- chromium: 2026-11-23T22:16:59.328Z; navigation source hashes missing or changed.
- firefox: 2026-11-23T22:17:45.002Z; navigation source hashes missing or changed.
- safari: 2026-11-23T22:17:05.859Z; navigation source hashes missing or changed.

### Repeated-navigation correction

The initial Chromium campaign failed in all four scenarios on the first Forward: SICP returned correctly, but TP Books returned to 0 px instead of 120 px. The prior implementation saved only when the book toolbar link was clicked. Restoration is now provided entirely by tp-markdown-multi-pages in both sites. The SICP-specific helper, its invocation in book-navigation.js and the TP Books bootstrap script have been removed. The common component saves the outgoing position on pagehide and restores both internal and cross-document history, without adding history entries. This recorded campaign runs after removing those local workarounds and rebuilding both sites from the updated library. The earlier failing record is retained in the downloadable data.

An initial Firefox test attempt encountered an execution-context change while polling during navigation. The polling now retries that transient browser error; other errors still fail the scenario. This was a test synchronization problem, not a successful navigation measurement.

The scope remains the Foreword and the collection introduction at the tested viewport. These checks do not establish preservation of exercise editor state, every book page, or changed viewport sizes. Expected and actual URLs and positions for every transition are included in the downloadable report.

From packages/home, with both servers and safaridriver running, reproduce using:

`SICP_URL=http://127.0.0.1:4352/ BOOK_URL=http://127.0.0.1:4347/sicp/ SAFARI_DRIVER_URL=http://127.0.0.1:4445 pnpm verify:history:cycles`

Use HISTORY_BROWSERS=chromium,firefox or HISTORY_BROWSERS=safari to restrict the run. Then run `pnpm --filter @tp/book-home prepare:docs` to regenerate this audit from the measurements.


[Download all expected and actual results and timings](docs/sicp-browser-compatibility-results.json).

## Chromium: examples

Full-campaign record: Chromium 151.0.7922.34, 2026-11-23T09:42:06.484Z to 2026-11-23T09:46:58.894Z.

Records are partial, stale or from multiple runs; no complete-campaign claim.

Targeted follow-up: chromium 151.0.7922.34, 6/6 checks, 2026-11-23T16:19:41.012Z to 2026-11-23T16:20:17.593Z.

Measured Run total: 185.618 s across 119 recorded timings.

Statuses: passed: 107, equivalent: 8, exercise-result: 3, expected-error: 1.

| Example | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| example-001 | passed | 0.403 | 5.972 |  |
| example-002 | passed | 0.223 | 0.395 |  |
| example-003 | passed | 0.209 | 0.364 |  |
| example-004 | passed | 0.218 | 0.374 |  |
| example-005 | passed | 0.210 | 0.366 |  |
| example-006 | passed | 0.209 | 0.365 |  |
| example-007 | passed | 0.223 | 0.378 |  |
| example-008 | passed | 0.209 | 0.364 |  |
| example-009 | passed | 0.208 | 0.364 |  |
| example-010 | passed | 0.235 | 0.390 |  |
| example-011 | passed | 0.231 | 0.389 |  |
| example-012 | passed | 9.024 | 11.828 |  |
| example-013 | passed | 0.239 | 5.283 |  |
| example-014 | passed | 0.297 | 0.514 |  |
| example-015 | passed | 0.201 | 0.461 |  |
| example-016 | equivalent | 0.646 | 0.934 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-017 | passed | 0.196 | 0.418 |  |
| example-018 | passed | 0.308 | 0.464 |  |
| example-019 | equivalent | 0.699 | 1.245 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-020 | passed | 1.065 | 1.221 |  |
| example-021 | passed | 0.207 | 0.363 |  |
| example-022 | passed | 0.212 | 0.369 |  |
| example-023 | passed | 0.189 | 0.383 |  |
| example-024 | passed | 0.199 | 0.354 |  |
| example-025 | passed | 0.323 | 1.283 |  |
| example-026 | passed | 0.152 | 0.406 |  |
| example-027 | passed | 0.160 | 0.314 |  |
| example-028 | passed | 0.167 | 0.322 |  |
| example-029 | passed | 0.177 | 0.332 |  |
| example-030 | passed | 7.358 | 19.819 |  |
| example-031 | passed | 0.418 | 2.882 |  |
| example-032 | passed | 0.311 | 0.569 |  |
| example-033 | passed | 0.471 | 0.859 |  |
| example-034 | passed | 0.263 | 0.837 |  |
| example-035 | passed | 0.262 | 0.424 |  |
| example-036 | passed | 0.418 | 0.576 |  |
| example-037 | passed | 0.309 | 0.466 |  |
| example-038 | passed | 0.287 | 0.445 |  |
| example-039 | passed | 0.312 | 0.470 |  |
| example-040 | passed | 0.264 | 0.443 |  |
| example-041 | passed | 0.305 | 0.463 |  |
| example-042 | passed | 0.316 | 0.473 |  |
| example-043 | passed | 0.337 | 0.498 |  |
| example-044 | passed | 0.312 | 0.473 |  |
| example-045 | passed | 0.277 | 0.434 |  |
| example-046 | passed | 0.288 | 0.445 |  |
| example-047 | passed | 0.290 | 0.448 |  |
| example-048 | passed | 0.291 | 0.449 |  |
| example-049 | passed | 0.325 | 0.483 |  |
| example-050 | passed | 0.287 | 0.444 |  |
| example-051 | passed | 0.293 | 0.451 |  |
| example-052 | passed | 0.447 | 0.605 |  |
| example-053 | passed | 0.279 | 0.439 |  |
| example-054 | passed | 0.532 | 2.298 |  |
| example-055 | passed | 0.161 | 0.445 |  |
| example-056 | passed | 0.180 | 0.335 |  |
| example-057 | passed | 0.197 | 0.351 |  |
| example-058 | passed | 0.169 | 0.326 |  |
| example-059 | passed | 0.400 | 1.991 |  |
| example-060 | passed | 0.163 | 0.361 |  |
| example-061 | passed | 0.183 | 0.338 |  |
| example-062 | passed | 0.184 | 0.338 |  |
| example-063 | passed | 0.177 | 0.333 |  |
| example-064 | passed | 0.185 | 0.340 |  |
| example-065 | passed | 0.174 | 0.329 |  |
| example-066 | passed | 0.178 | 0.332 |  |
| example-067 | passed | 0.175 | 0.330 |  |
| example-068 | passed | 0.142 | 0.489 |  |
| example-069 | passed | 0.147 | 0.329 |  |
| example-070 | passed | 0.153 | 0.306 |  |
| example-071 | exercise-result | 2.152 | 10.113 |  |
| example-072 | exercise-result | 0.217 | 0.847 |  |
| example-073 | passed | 0.219 | 0.417 |  |
| example-074 | passed | 0.222 | 0.377 |  |
| example-075 | passed | 0.233 | 0.389 |  |
| example-076 | passed | 0.270 | 0.426 |  |
| example-077 | passed | 0.245 | 0.402 |  |
| example-078 | passed | 0.313 | 0.469 |  |
| example-079 | passed | 0.333 | 0.490 |  |
| example-080 | passed | 0.264 | 0.421 |  |
| example-081 | passed | 0.285 | 0.441 |  |
| example-082 | expected-error | 0.304 | 0.461 | Error: Contradiction |
| example-083 | passed | 0.341 | 0.499 |  |
| example-084 | passed | 0.362 | 0.518 |  |
| example-085 | passed | 0.155 | 0.820 |  |
| example-086 | passed | 1.436 | 6.603 |  |
| example-087 | passed | 8.917 | 9.142 |  |
| example-088 | equivalent | 0.286 | 0.724 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-089 | equivalent | 0.640 | 0.855 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-090 | passed | 0.707 | 0.946 |  |
| example-091 | equivalent | 1.574 | 1.735 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-092 | equivalent | 16.242 | 16.650 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-093 | passed | 0.329 | 3.143 |  |
| example-094 | passed | 0.673 | 2.422 |  |
| example-095 | passed | 0.421 | 1.474 |  |
| example-096 | exercise-result | 0.428 | 0.583 |  |
| example-097 | passed | 0.834 | 0.988 |  |
| example-098 | passed | 16.388 | 16.575 |  |
| example-099 | equivalent | 16.272 | 16.426 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-100 | passed | 2.943 | 5.818 |  |
| example-101 | passed | 2.277 | 2.504 |  |
| example-102 | passed | 3.499 | 3.672 |  |
| example-103 | passed | 6.401 | 6.561 |  |
| example-104 | passed | 4.101 | 4.258 |  |
| example-105 | passed | 1.747 | 1.904 |  |
| example-106 | passed | 1.292 | 1.448 |  |
| example-107 | passed | 1.843 | 2.044 |  |
| example-108 | passed | 4.386 | 12.526 |  |
| example-109 | passed | 2.449 | 2.940 |  |
| example-110 | passed | 12.448 | 12.616 |  |
| example-111 | passed | 0.395 | 0.813 |  |
| example-112 | equivalent | 4.825 | 5.782 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-113 | passed | 0.234 | 1.751 |  |
| example-114 | passed | 6.656 | 10.168 |  |
| example-115 | passed | 4.957 | 5.004 |  |
| example-116 | passed | 4.441 | 4.477 |  |
| example-117 | passed | 5.026 | 5.057 |  |
| example-118 | passed | 4.387 | 4.422 |  |
| example-119 | passed | 4.990 | 5.039 |  |

## Chromium: solutions

Version: 151.0.7922.34. From 2026-11-23T09:52:25.522Z to 2026-11-23T10:09:45.335Z.

Measured Run total: 990.766 s across 257 recorded timings.

| Exercise | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| 1.2 | passed | 0.292 | 0.500 |  |
| 1.3 | passed | 0.230 | 0.373 |  |
| 1.7 | passed | 0.250 | 0.385 |  |
| 1.8 | passed | 0.252 | 0.393 |  |
| 1.11 | passed | 0.277 | 0.425 |  |
| 1.12 | passed | 0.261 | 0.431 |  |
| 1.16 | passed | 0.248 | 0.396 |  |
| 1.17 | passed | 0.243 | 0.377 |  |
| 1.18 | passed | 0.255 | 0.395 |  |
| 1.19 | passed | 0.268 | 0.420 |  |
| 1.22 | passed | 0.334 | 0.480 |  |
| 1.23 | passed | 0.293 | 0.429 |  |
| 1.24 | passed | 0.876 | 1.003 |  |
| 1.27 | passed | 3.365 | 3.493 |  |
| 1.28 | passed | 0.348 | 0.486 |  |
| 1.29 | passed | 0.288 | 0.419 |  |
| 1.30 | passed | 0.240 | 0.374 |  |
| 1.31 | passed | 0.296 | 0.457 |  |
| 1.32 | passed | 0.253 | 0.395 |  |
| 1.33 | passed | 0.242 | 0.381 |  |
| 1.35 | passed | 0.269 | 0.411 |  |
| 1.36 | passed | 1.116 | 1.263 |  |
| 1.37 | passed | 0.259 | 0.407 |  |
| 1.38 | passed | 0.259 | 0.405 |  |
| 1.39 | passed | 0.266 | 0.401 |  |
| 1.40 | passed | 0.251 | 0.392 |  |
| 1.41 | passed | 0.237 | 0.383 |  |
| 1.42 | passed | 0.254 | 0.390 |  |
| 1.43 | passed | 0.248 | 0.391 |  |
| 1.44 | passed | 0.244 | 0.375 |  |
| 1.45 | passed | 0.369 | 0.503 |  |
| 1.46 | passed | 1.471 | 1.603 |  |
| 2.1 | passed | 0.250 | 0.383 |  |
| 2.2 | passed | 0.238 | 0.373 |  |
| 2.3 | passed | 0.245 | 0.382 |  |
| 2.4 | passed | 0.249 | 0.381 |  |
| 2.5 | passed | 0.237 | 0.368 |  |
| 2.6 | passed | 0.238 | 0.370 |  |
| 2.7 | passed | 0.258 | 0.392 |  |
| 2.8 | passed | 0.255 | 0.392 |  |
| 2.10 | passed | 0.239 | 0.382 |  |
| 2.11 | passed | 0.577 | 0.753 |  |
| 2.12 | passed | 0.253 | 0.399 |  |
| 2.14 | passed | 0.266 | 0.407 |  |
| 2.17 | passed | 0.236 | 0.370 |  |
| 2.18 | passed | 0.226 | 0.359 |  |
| 2.19 | passed | 0.375 | 0.515 |  |
| 2.20 | passed | 0.238 | 0.377 |  |
| 2.21 | passed | 0.243 | 0.379 |  |
| 2.23 | passed | 0.244 | 0.387 |  |
| 2.25 | passed | 0.233 | 0.368 |  |
| 2.27 | passed | 0.255 | 0.381 |  |
| 2.28 | passed | 0.251 | 0.386 |  |
| 2.29 | passed | 0.226 | 0.366 |  |
| 2.30 | passed | 0.244 | 0.382 |  |
| 2.31 | passed | 0.258 | 0.395 |  |
| 2.32 | passed | 0.226 | 0.379 |  |
| 2.33 | passed | 0.238 | 0.382 |  |
| 2.34 | passed | 0.256 | 0.388 |  |
| 2.35 | passed | 0.243 | 0.384 |  |
| 2.36 | passed | 0.258 | 0.391 |  |
| 2.37 | passed | 0.266 | 0.404 |  |
| 2.39 | passed | 0.232 | 0.371 |  |
| 2.40 | passed | 0.247 | 0.381 |  |
| 2.41 | passed | 0.276 | 0.409 |  |
| 2.42 | passed | 14.270 | 14.404 |  |
| 2.44 | passed | 0.306 | 0.453 |  |
| 2.45 | passed | 0.281 | 0.439 |  |
| 2.46 | passed | 0.244 | 0.377 |  |
| 2.47 | passed | 0.247 | 0.393 |  |
| 2.48 | passed | 0.244 | 0.385 |  |
| 2.49 | passed | 0.285 | 0.425 |  |
| 2.50 | passed | 0.534 | 0.684 |  |
| 2.51 | passed | 0.696 | 0.834 |  |
| 2.52 | passed | 0.471 | 0.610 |  |
| 2.54 | passed | 0.231 | 0.366 |  |
| 2.56 | passed | 0.317 | 0.454 |  |
| 2.57 | passed | 0.397 | 0.537 |  |
| 2.58 | passed | 0.473 | 0.606 |  |
| 2.59 | passed | 0.392 | 0.517 |  |
| 2.60 | passed | 0.309 | 0.439 |  |
| 2.61 | passed | 0.241 | 0.367 |  |
| 2.62 | passed | 0.243 | 0.378 |  |
| 2.65 | passed | 0.291 | 0.425 |  |
| 2.66 | passed | 0.222 | 0.351 |  |
| 2.68 | passed | 0.437 | 0.571 |  |
| 2.69 | passed | 0.446 | 0.592 |  |
| 2.73 | passed | 0.362 | 0.509 |  |
| 2.74 | passed | 0.234 | 0.364 |  |
| 2.75 | passed | 0.333 | 0.462 |  |
| 2.78 | passed | 0.232 | 0.363 |  |
| 2.79 | passed | 0.324 | 0.470 |  |
| 2.80 | passed | 0.499 | 0.639 |  |
| 2.81 | passed | 0.523 | 0.661 |  |
| 2.82 | passed | 1.177 | 1.341 |  |
| 2.83 | passed | 0.265 | 0.409 |  |
| 2.84 | passed | 0.310 | 0.452 |  |
| 2.85 | passed | 0.623 | 0.768 |  |
| 2.86 | passed | 0.423 | 0.616 |  |
| 2.87 | passed | 0.261 | 0.401 |  |
| 2.88 | passed | 0.534 | 0.671 |  |
| 2.89 | passed | 0.253 | 0.383 |  |
| 2.90 | passed | 0.540 | 0.677 |  |
| 2.91 | passed | 0.939 | 1.088 |  |
| 2.92 | passed | 0.569 | 0.707 |  |
| 2.93 | passed | 1.448 | 1.594 |  |
| 2.94 | passed | 2.483 | 2.704 |  |
| 2.95 | passed | 5.217 | 5.364 |  |
| 2.96 | passed | 5.673 | 5.812 |  |
| 2.97 | passed | 8.264 | 8.406 |  |
| 3.1 | passed | 0.253 | 0.384 |  |
| 3.2 | passed | 0.252 | 0.382 |  |
| 3.3 | passed | 0.241 | 0.373 |  |
| 3.4 | passed | 0.261 | 0.388 |  |
| 3.5 | passed | 10.096 | 10.228 |  |
| 3.6 | passed | 0.275 | 0.404 |  |
| 3.7 | passed | 0.258 | 0.390 |  |
| 3.8 | passed | 0.231 | 0.359 |  |
| 3.17 | passed | 0.245 | 0.376 |  |
| 3.18 | passed | 0.236 | 0.362 |  |
| 3.19 | passed | 0.230 | 0.354 |  |
| 3.21 | passed | 0.312 | 0.441 |  |
| 3.22 | passed | 0.305 | 0.434 |  |
| 3.23 | passed | 0.411 | 0.543 |  |
| 3.24 | passed | 0.261 | 0.389 |  |
| 3.25 | passed | 0.255 | 0.387 |  |
| 3.26 | passed | 0.267 | 0.397 |  |
| 3.28 | passed | 0.334 | 0.467 |  |
| 3.29 | passed | 0.442 | 0.579 |  |
| 3.30 | passed | 1.684 | 1.817 |  |
| 3.33 | passed | 0.497 | 0.632 |  |
| 3.35 | passed | 0.325 | 0.460 |  |
| 3.37 | passed | 0.642 | 0.776 |  |
| 3.47 | passed | 0.253 | 0.382 |  |
| 3.48 | passed | 0.326 | 0.457 |  |
| 3.50 | passed | 0.480 | 0.627 |  |
| 3.54 | passed | 0.448 | 0.581 |  |
| 3.55 | passed | 0.398 | 0.530 |  |
| 3.56 | passed | 0.806 | 0.958 |  |
| 3.59 | passed | 0.602 | 0.741 |  |
| 3.60 | passed | 2.302 | 2.458 |  |
| 3.61 | passed | 1.261 | 1.404 |  |
| 3.62 | passed | 2.173 | 2.308 |  |
| 3.64 | passed | 0.365 | 0.497 |  |
| 3.65 | passed | 1.069 | 1.202 |  |
| 3.67 | passed | 1.015 | 1.154 |  |
| 3.69 | passed | 2.165 | 2.301 |  |
| 3.70 | passed | 0.394 | 0.532 |  |
| 3.71 | passed | 2.796 | 2.961 |  |
| 3.72 | passed | 5.951 | 6.085 |  |
| 3.73 | passed | 0.468 | 0.603 |  |
| 3.74 | passed | 0.442 | 0.577 |  |
| 3.75 | passed | 0.324 | 0.458 |  |
| 3.76 | passed | 0.581 | 0.717 |  |
| 3.77 | passed | 0.366 | 0.502 |  |
| 3.78 | passed | 0.459 | 0.593 |  |
| 3.79 | passed | 0.397 | 0.532 |  |
| 3.80 | passed | 0.476 | 0.611 |  |
| 3.81 | passed | 0.301 | 0.436 |  |
| 3.82 | passed | 14.502 | 14.639 |  |
| 4.1 | passed | 0.602 | 0.778 |  |
| 4.2 | passed | 0.411 | 0.575 |  |
| 4.3 | passed | 0.456 | 0.636 |  |
| 4.4 | passed | 0.386 | 0.552 |  |
| 4.5 | passed | 0.487 | 0.650 |  |
| 4.6 | passed | 0.443 | 0.608 |  |
| 4.7 | passed | 0.530 | 0.694 |  |
| 4.8 | passed | 0.909 | 1.073 |  |
| 4.9 | passed | 0.872 | 1.036 |  |
| 4.10 | passed | 0.422 | 0.586 |  |
| 4.11 | passed | 0.494 | 0.659 |  |
| 4.12 | passed | 0.440 | 0.603 |  |
| 4.13 | passed | 0.474 | 0.638 |  |
| 4.17 | passed | 1.183 | 1.350 |  |
| 4.21 | passed | 0.901 | 1.068 |  |
| 4.22 | passed | 0.365 | 0.542 |  |
| 4.23 | passed | 0.435 | 0.594 |  |
| 4.25 | passed | 2.289 | 2.452 |  |
| 4.27 | passed | 0.387 | 0.547 |  |
| 4.29 | passed | 0.548 | 0.714 |  |
| 4.30 | passed | 0.586 | 0.744 |  |
| 4.32 | passed | 0.466 | 0.626 |  |
| 4.33 | passed | 0.399 | 0.558 |  |
| 4.34 | passed | 0.399 | 0.564 |  |
| 4.35 | passed | 0.424 | 0.593 |  |
| 4.36 | passed | 14.225 | 14.384 |  |
| 4.37 | passed | 12.039 | 12.201 |  |
| 4.39 | passed | 12.981 | 13.148 |  |
| 4.40 | passed | 0.503 | 0.666 |  |
| 4.41 | passed | 0.495 | 0.663 |  |
| 4.42 | passed | 11.705 | 11.864 |  |
| 4.43 | passed | 11.807 | 11.971 |  |
| 4.44 | passed | 4.203 | 4.371 |  |
| 4.45 | passed | 22.867 | 23.032 |  |
| 4.49 | passed | 3.523 | 3.688 |  |
| 4.50 | passed | 2.962 | 3.127 |  |
| 4.51 | passed | 0.627 | 0.792 |  |
| 4.52 | passed | 0.896 | 1.061 |  |
| 4.53 | passed | 0.532 | 0.728 |  |
| 4.55 | passed | 0.694 | 0.861 |  |
| 4.56 | passed | 4.364 | 4.535 |  |
| 4.57 | passed | 18.610 | 18.779 |  |
| 4.58 | passed | 39.625 | 39.813 |  |
| 4.59 | passed | 18.584 | 18.749 |  |
| 4.60 | passed | 6.010 | 6.174 |  |
| 4.61 | passed | 46.770 | 46.948 |  |
| 4.63 | passed | 5.796 | 5.964 |  |
| 4.64 | passed | 8.206 | 8.378 |  |
| 4.67 | passed | 3.467 | 3.631 |  |
| 4.68 | passed | 2.971 | 3.135 |  |
| 4.69 | passed | 24.305 | 24.469 |  |
| 4.70 | passed | 21.154 | 21.316 |  |
| 4.75 | passed | 3.468 | 3.635 |  |
| 4.76 | passed | 3.412 | 3.577 |  |
| 4.77 | passed | 5.535 | 5.696 |  |
| 4.78 | passed | 4.431 | 4.596 |  |
| 4.79 | passed | 16.122 | 16.284 |  |
| 4.80 | passed | 8.349 | 8.512 |  |
| 5.2 | passed | 6.082 | 6.250 |  |
| 5.3 | passed | 6.487 | 6.653 |  |
| 5.4 | passed | 7.288 | 7.454 |  |
| 5.6 | passed | 17.779 | 17.946 |  |
| 5.7 | passed | 7.256 | 7.428 |  |
| 5.8 | passed | 5.491 | 5.658 |  |
| 5.9 | passed | 5.544 | 5.711 |  |
| 5.10 | passed | 5.649 | 5.817 |  |
| 5.11 | passed | 5.667 | 5.835 |  |
| 5.12 | passed | 5.637 | 5.903 |  |
| 5.13 | passed | 5.516 | 5.687 |  |
| 5.14 | passed | 7.018 | 7.185 |  |
| 5.15 | passed | 5.922 | 6.087 |  |
| 5.16 | passed | 5.599 | 5.762 |  |
| 5.17 | passed | 5.606 | 5.770 |  |
| 5.18 | passed | 5.556 | 5.719 |  |
| 5.19 | passed | 5.635 | 5.799 |  |
| 5.21 | passed | 8.444 | 8.607 |  |
| 5.22 | passed | 6.250 | 6.446 |  |
| 5.23 | passed | 8.843 | 9.007 |  |
| 5.24 | passed | 9.585 | 9.773 |  |
| 5.25 | passed | 9.681 | 9.847 |  |
| 5.28 | passed | 11.719 | 11.884 |  |
| 5.30 | passed | 8.552 | 8.738 |  |
| 5.32 | passed | 8.292 | 8.458 |  |
| 5.36 | passed | 6.915 | 7.075 |  |
| 5.37 | passed | 6.613 | 6.777 |  |
| 5.38 | passed | 5.812 | 5.976 |  |
| 5.39 | passed | 5.474 | 5.640 |  |
| 5.40 | passed | 6.797 | 6.969 |  |
| 5.41 | passed | 5.515 | 5.676 |  |
| 5.42 | passed | 7.047 | 7.209 |  |
| 5.43 | passed | 11.253 | 11.418 |  |
| 5.44 | passed | 6.943 | 7.125 |  |
| 5.47 | passed | 12.848 | 13.013 |  |
| 5.48 | passed | 6.471 | 6.633 |  |
| 5.49 | passed | 6.807 | 6.973 |  |
| 5.50 | passed | 217.458 | 217.626 |  |
| 5.52 | passed | 7.743 | 7.910 |  |

## Firefox: examples

Version: 153.0. From 2026-11-23T16:26:01.450Z to 2026-11-23T16:34:14.445Z.

Measured Run total: 357.718 s across 119 recorded timings.

Statuses: passed: 108, equivalent: 7, exercise-result: 3, expected-error: 1.

| Example | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| example-001 | passed | 0.489 | 9.229 |  |
| example-002 | passed | 0.371 | 0.499 |  |
| example-003 | passed | 0.377 | 0.467 |  |
| example-004 | passed | 0.376 | 0.434 |  |
| example-005 | passed | 0.342 | 0.402 |  |
| example-006 | passed | 0.344 | 0.405 |  |
| example-007 | passed | 0.378 | 0.444 |  |
| example-008 | passed | 0.364 | 0.436 |  |
| example-009 | passed | 0.350 | 0.410 |  |
| example-010 | passed | 0.400 | 0.461 |  |
| example-011 | passed | 0.366 | 0.426 |  |
| example-012 | passed | 20.059 | 21.808 |  |
| example-013 | passed | 0.353 | 7.556 |  |
| example-014 | passed | 0.357 | 1.434 |  |
| example-015 | passed | 0.374 | 0.538 |  |
| example-016 | equivalent | 0.623 | 1.094 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-017 | passed | 0.370 | 1.182 |  |
| example-018 | passed | 0.386 | 0.515 |  |
| example-019 | passed | 1.599 | 1.780 |  |
| example-020 | passed | 2.368 | 2.446 |  |
| example-021 | passed | 0.409 | 0.563 |  |
| example-022 | passed | 0.405 | 0.508 |  |
| example-023 | passed | 0.553 | 0.637 |  |
| example-024 | passed | 0.367 | 0.445 |  |
| example-025 | passed | 0.309 | 2.136 |  |
| example-026 | passed | 0.347 | 0.415 |  |
| example-027 | passed | 0.342 | 0.397 |  |
| example-028 | passed | 0.344 | 0.439 |  |
| example-029 | passed | 0.330 | 0.457 |  |
| example-030 | passed | 0.418 | 33.353 |  |
| example-031 | passed | 0.493 | 0.844 |  |
| example-032 | passed | 0.486 | 0.665 |  |
| example-033 | passed | 0.453 | 0.609 |  |
| example-034 | passed | 0.446 | 0.559 |  |
| example-035 | passed | 0.409 | 0.505 |  |
| example-036 | passed | 0.707 | 0.803 |  |
| example-037 | passed | 0.444 | 0.536 |  |
| example-038 | passed | 0.408 | 0.507 |  |
| example-039 | passed | 0.453 | 0.551 |  |
| example-040 | passed | 0.412 | 0.510 |  |
| example-041 | passed | 0.443 | 0.551 |  |
| example-042 | passed | 0.541 | 0.650 |  |
| example-043 | passed | 0.490 | 0.624 |  |
| example-044 | passed | 0.468 | 0.570 |  |
| example-045 | passed | 0.469 | 0.594 |  |
| example-046 | passed | 0.431 | 0.531 |  |
| example-047 | passed | 0.448 | 0.568 |  |
| example-048 | passed | 0.414 | 0.510 |  |
| example-049 | passed | 0.444 | 0.542 |  |
| example-050 | passed | 0.410 | 0.506 |  |
| example-051 | passed | 0.436 | 0.529 |  |
| example-052 | passed | 0.728 | 0.820 |  |
| example-053 | passed | 0.425 | 0.518 |  |
| example-054 | passed | 0.321 | 2.257 |  |
| example-055 | passed | 0.274 | 0.385 |  |
| example-056 | passed | 0.375 | 0.421 |  |
| example-057 | passed | 0.319 | 0.392 |  |
| example-058 | passed | 0.268 | 0.297 |  |
| example-059 | passed | 0.355 | 2.881 |  |
| example-060 | passed | 0.290 | 0.426 |  |
| example-061 | passed | 0.322 | 0.378 |  |
| example-062 | passed | 0.337 | 0.401 |  |
| example-063 | passed | 0.316 | 0.369 |  |
| example-064 | passed | 0.344 | 0.457 |  |
| example-065 | passed | 0.273 | 0.311 |  |
| example-066 | passed | 0.366 | 0.410 |  |
| example-067 | passed | 0.293 | 0.340 |  |
| example-068 | passed | 0.260 | 0.544 |  |
| example-069 | passed | 0.233 | 0.255 |  |
| example-070 | passed | 0.243 | 0.263 |  |
| example-071 | exercise-result | 0.444 | 10.560 |  |
| example-072 | exercise-result | 0.348 | 0.425 |  |
| example-073 | passed | 0.462 | 0.548 |  |
| example-074 | passed | 0.345 | 0.432 |  |
| example-075 | passed | 0.370 | 0.466 |  |
| example-076 | passed | 0.479 | 0.634 |  |
| example-077 | passed | 0.357 | 0.455 |  |
| example-078 | passed | 0.485 | 0.550 |  |
| example-079 | passed | 0.516 | 0.580 |  |
| example-080 | passed | 0.409 | 0.477 |  |
| example-081 | passed | 0.478 | 0.546 |  |
| example-082 | expected-error | 0.502 | 0.572 | Error: Contradiction |
| example-083 | passed | 0.540 | 0.605 |  |
| example-084 | passed | 0.596 | 0.661 |  |
| example-085 | passed | 0.270 | 0.590 |  |
| example-086 | passed | 2.701 | 10.300 |  |
| example-087 | passed | 17.100 | 17.403 |  |
| example-088 | equivalent | 0.462 | 0.560 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-089 | equivalent | 1.085 | 1.291 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-090 | passed | 1.272 | 1.578 |  |
| example-091 | equivalent | 2.635 | 2.954 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-092 | equivalent | 31.242 | 31.375 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-093 | passed | 0.820 | 3.765 |  |
| example-094 | passed | 1.039 | 1.114 |  |
| example-095 | passed | 0.509 | 1.852 |  |
| example-096 | exercise-result | 0.781 | 0.963 |  |
| example-097 | passed | 1.745 | 1.784 |  |
| example-098 | passed | 31.036 | 31.108 |  |
| example-099 | equivalent | 32.260 | 33.229 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-100 | passed | 4.608 | 8.782 |  |
| example-101 | passed | 8.363 | 8.923 |  |
| example-102 | passed | 20.784 | 20.953 |  |
| example-103 | passed | 25.352 | 25.633 |  |
| example-104 | passed | 8.234 | 8.417 |  |
| example-105 | passed | 3.414 | 3.457 |  |
| example-106 | passed | 2.683 | 2.779 |  |
| example-107 | passed | 3.591 | 3.637 |  |
| example-108 | passed | 5.156 | 10.037 |  |
| example-109 | passed | 4.377 | 4.522 |  |
| example-110 | passed | 25.106 | 25.211 |  |
| example-111 | passed | 0.576 | 1.188 |  |
| example-112 | equivalent | 9.448 | 9.990 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-113 | passed | 0.433 | 2.301 |  |
| example-114 | passed | 8.538 | 8.685 |  |
| example-115 | passed | 9.376 | 9.598 |  |
| example-116 | passed | 8.531 | 8.732 |  |
| example-117 | passed | 9.510 | 9.576 |  |
| example-118 | passed | 8.529 | 8.685 |  |
| example-119 | passed | 9.304 | 9.399 |  |

## Firefox: solutions

Version: 153.0. From 2026-11-23T10:31:32.264Z to 2026-11-23T11:06:11.590Z.

Measured Run total: 1967.403 s across 257 recorded timings.

| Exercise | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| 1.2 | passed | 0.371 | 0.695 |  |
| 1.3 | passed | 0.358 | 0.550 |  |
| 1.7 | passed | 0.367 | 0.574 |  |
| 1.8 | passed | 0.377 | 0.574 |  |
| 1.11 | passed | 0.351 | 0.534 |  |
| 1.12 | passed | 0.366 | 0.536 |  |
| 1.16 | passed | 0.348 | 0.521 |  |
| 1.17 | passed | 0.379 | 0.571 |  |
| 1.18 | passed | 0.489 | 0.709 |  |
| 1.19 | passed | 0.466 | 0.859 |  |
| 1.22 | passed | 0.591 | 0.926 |  |
| 1.23 | passed | 0.610 | 0.900 |  |
| 1.24 | passed | 1.812 | 2.116 |  |
| 1.27 | passed | 7.777 | 7.994 |  |
| 1.28 | passed | 0.632 | 0.900 |  |
| 1.29 | passed | 0.500 | 0.736 |  |
| 1.30 | passed | 0.371 | 0.586 |  |
| 1.31 | passed | 0.413 | 0.601 |  |
| 1.32 | passed | 0.343 | 0.539 |  |
| 1.33 | passed | 0.370 | 0.557 |  |
| 1.35 | passed | 0.364 | 0.642 |  |
| 1.36 | passed | 2.163 | 2.361 |  |
| 1.37 | passed | 0.377 | 0.561 |  |
| 1.38 | passed | 0.391 | 0.597 |  |
| 1.39 | passed | 0.508 | 0.707 |  |
| 1.40 | passed | 0.409 | 0.611 |  |
| 1.41 | passed | 0.361 | 0.609 |  |
| 1.42 | passed | 0.395 | 0.634 |  |
| 1.43 | passed | 0.362 | 0.653 |  |
| 1.44 | passed | 0.415 | 0.663 |  |
| 1.45 | passed | 0.631 | 0.898 |  |
| 1.46 | passed | 2.814 | 3.015 |  |
| 2.1 | passed | 0.352 | 0.559 |  |
| 2.2 | passed | 0.351 | 0.536 |  |
| 2.3 | passed | 0.342 | 0.531 |  |
| 2.4 | passed | 0.346 | 0.523 |  |
| 2.5 | passed | 0.390 | 0.574 |  |
| 2.6 | passed | 0.378 | 0.565 |  |
| 2.7 | passed | 0.439 | 0.691 |  |
| 2.8 | passed | 0.362 | 0.568 |  |
| 2.10 | passed | 0.366 | 0.655 |  |
| 2.11 | passed | 1.004 | 1.206 |  |
| 2.12 | passed | 0.385 | 0.612 |  |
| 2.14 | passed | 0.396 | 0.591 |  |
| 2.17 | passed | 0.372 | 0.568 |  |
| 2.18 | passed | 0.341 | 0.526 |  |
| 2.19 | passed | 0.587 | 0.763 |  |
| 2.20 | passed | 0.342 | 0.517 |  |
| 2.21 | passed | 0.372 | 0.555 |  |
| 2.23 | passed | 0.352 | 0.537 |  |
| 2.25 | passed | 0.347 | 0.660 |  |
| 2.27 | passed | 0.361 | 0.550 |  |
| 2.28 | passed | 0.403 | 0.626 |  |
| 2.29 | passed | 0.349 | 0.563 |  |
| 2.30 | passed | 0.366 | 0.551 |  |
| 2.31 | passed | 0.376 | 0.571 |  |
| 2.32 | passed | 0.353 | 0.533 |  |
| 2.33 | passed | 0.362 | 0.557 |  |
| 2.34 | passed | 0.359 | 0.545 |  |
| 2.35 | passed | 0.369 | 0.545 |  |
| 2.36 | passed | 0.377 | 0.703 |  |
| 2.37 | passed | 0.393 | 0.569 |  |
| 2.39 | passed | 0.371 | 0.543 |  |
| 2.40 | passed | 0.438 | 0.641 |  |
| 2.41 | passed | 0.409 | 0.605 |  |
| 2.42 | passed | 30.556 | 30.761 |  |
| 2.44 | passed | 0.473 | 0.682 |  |
| 2.45 | passed | 0.439 | 0.631 |  |
| 2.46 | passed | 0.357 | 0.534 |  |
| 2.47 | passed | 0.362 | 0.539 |  |
| 2.48 | passed | 0.356 | 0.569 |  |
| 2.49 | passed | 0.433 | 0.623 |  |
| 2.50 | passed | 0.954 | 1.147 |  |
| 2.51 | passed | 1.283 | 1.473 |  |
| 2.52 | passed | 0.813 | 1.003 |  |
| 2.54 | passed | 0.365 | 0.545 |  |
| 2.56 | passed | 0.525 | 0.714 |  |
| 2.57 | passed | 0.664 | 0.856 |  |
| 2.58 | passed | 0.841 | 1.061 |  |
| 2.59 | passed | 0.624 | 0.799 |  |
| 2.60 | passed | 0.496 | 0.754 |  |
| 2.61 | passed | 0.365 | 0.564 |  |
| 2.62 | passed | 0.438 | 0.625 |  |
| 2.65 | passed | 0.463 | 0.655 |  |
| 2.66 | passed | 0.351 | 0.552 |  |
| 2.68 | passed | 0.760 | 0.959 |  |
| 2.69 | passed | 0.746 | 0.938 |  |
| 2.73 | passed | 0.610 | 0.800 |  |
| 2.74 | passed | 0.369 | 0.546 |  |
| 2.75 | passed | 0.486 | 0.659 |  |
| 2.78 | passed | 0.352 | 0.661 |  |
| 2.79 | passed | 0.538 | 0.714 |  |
| 2.80 | passed | 0.877 | 1.073 |  |
| 2.81 | passed | 0.956 | 1.161 |  |
| 2.82 | passed | 2.320 | 2.525 |  |
| 2.83 | passed | 0.435 | 0.636 |  |
| 2.84 | passed | 0.480 | 0.671 |  |
| 2.85 | passed | 1.177 | 1.365 |  |
| 2.86 | passed | 0.730 | 0.910 |  |
| 2.87 | passed | 0.432 | 0.624 |  |
| 2.88 | passed | 0.940 | 1.231 |  |
| 2.89 | passed | 0.354 | 0.522 |  |
| 2.90 | passed | 0.959 | 1.132 |  |
| 2.91 | passed | 1.716 | 1.881 |  |
| 2.92 | passed | 0.981 | 1.153 |  |
| 2.93 | passed | 2.801 | 2.959 |  |
| 2.94 | passed | 4.726 | 4.911 |  |
| 2.95 | passed | 10.145 | 10.327 |  |
| 2.96 | passed | 10.879 | 11.072 |  |
| 2.97 | passed | 15.551 | 15.744 |  |
| 3.1 | passed | 0.351 | 0.526 |  |
| 3.2 | passed | 0.364 | 0.524 |  |
| 3.3 | passed | 0.355 | 0.519 |  |
| 3.4 | passed | 0.358 | 0.518 |  |
| 3.5 | passed | 19.503 | 19.671 |  |
| 3.6 | passed | 0.386 | 0.554 |  |
| 3.7 | passed | 0.401 | 0.573 |  |
| 3.8 | passed | 0.351 | 0.518 |  |
| 3.17 | passed | 0.367 | 0.528 |  |
| 3.18 | passed | 0.354 | 0.514 |  |
| 3.19 | passed | 0.353 | 0.562 |  |
| 3.21 | passed | 0.464 | 0.634 |  |
| 3.22 | passed | 0.480 | 0.645 |  |
| 3.23 | passed | 0.672 | 0.851 |  |
| 3.24 | passed | 0.369 | 0.531 |  |
| 3.25 | passed | 0.402 | 0.579 |  |
| 3.26 | passed | 0.401 | 0.572 |  |
| 3.28 | passed | 0.525 | 0.685 |  |
| 3.29 | passed | 0.744 | 0.920 |  |
| 3.30 | passed | 3.154 | 3.325 |  |
| 3.33 | passed | 0.828 | 1.090 |  |
| 3.35 | passed | 0.528 | 0.732 |  |
| 3.37 | passed | 1.113 | 1.288 |  |
| 3.47 | passed | 0.390 | 0.552 |  |
| 3.48 | passed | 0.512 | 0.687 |  |
| 3.50 | passed | 0.811 | 0.986 |  |
| 3.54 | passed | 0.717 | 0.898 |  |
| 3.55 | passed | 0.657 | 0.827 |  |
| 3.56 | passed | 1.425 | 1.597 |  |
| 3.59 | passed | 1.024 | 1.203 |  |
| 3.60 | passed | 4.265 | 4.549 |  |
| 3.61 | passed | 2.478 | 2.661 |  |
| 3.62 | passed | 4.051 | 4.224 |  |
| 3.64 | passed | 0.569 | 0.757 |  |
| 3.65 | passed | 1.965 | 2.155 |  |
| 3.67 | passed | 1.815 | 1.979 |  |
| 3.69 | passed | 3.988 | 4.227 |  |
| 3.70 | passed | 0.653 | 0.824 |  |
| 3.71 | passed | 5.189 | 5.358 |  |
| 3.72 | passed | 11.296 | 11.479 |  |
| 3.73 | passed | 0.779 | 0.979 |  |
| 3.74 | passed | 0.729 | 0.906 |  |
| 3.75 | passed | 0.494 | 0.671 |  |
| 3.76 | passed | 1.010 | 1.185 |  |
| 3.77 | passed | 0.564 | 0.758 |  |
| 3.78 | passed | 0.753 | 0.935 |  |
| 3.79 | passed | 0.628 | 0.804 |  |
| 3.80 | passed | 0.847 | 1.021 |  |
| 3.81 | passed | 0.471 | 0.657 |  |
| 3.82 | passed | 27.392 | 27.605 |  |
| 4.1 | passed | 1.011 | 1.246 |  |
| 4.2 | passed | 0.643 | 0.852 |  |
| 4.3 | passed | 0.748 | 0.953 |  |
| 4.4 | passed | 0.631 | 0.840 |  |
| 4.5 | passed | 0.801 | 1.001 |  |
| 4.6 | passed | 0.800 | 1.012 |  |
| 4.7 | passed | 0.928 | 1.139 |  |
| 4.8 | passed | 1.682 | 1.926 |  |
| 4.9 | passed | 1.521 | 1.739 |  |
| 4.10 | passed | 0.701 | 0.899 |  |
| 4.11 | passed | 0.837 | 1.095 |  |
| 4.12 | passed | 0.721 | 0.930 |  |
| 4.13 | passed | 0.803 | 1.010 |  |
| 4.17 | passed | 2.188 | 2.396 |  |
| 4.21 | passed | 1.645 | 1.851 |  |
| 4.22 | passed | 0.611 | 0.822 |  |
| 4.23 | passed | 0.739 | 0.962 |  |
| 4.25 | passed | 4.337 | 4.542 |  |
| 4.27 | passed | 0.615 | 0.830 |  |
| 4.29 | passed | 0.934 | 1.133 |  |
| 4.30 | passed | 1.035 | 1.322 |  |
| 4.32 | passed | 0.787 | 0.996 |  |
| 4.33 | passed | 0.650 | 0.853 |  |
| 4.34 | passed | 0.699 | 0.909 |  |
| 4.35 | passed | 0.720 | 0.929 |  |
| 4.36 | passed | 27.738 | 27.950 |  |
| 4.37 | passed | 24.178 | 24.419 |  |
| 4.39 | passed | 24.299 | 24.518 |  |
| 4.40 | passed | 0.837 | 1.042 |  |
| 4.41 | passed | 0.849 | 1.065 |  |
| 4.42 | passed | 22.909 | 23.125 |  |
| 4.43 | passed | 22.667 | 22.876 |  |
| 4.44 | passed | 8.104 | 8.318 |  |
| 4.45 | passed | 45.091 | 45.310 |  |
| 4.49 | passed | 6.827 | 7.060 |  |
| 4.50 | passed | 5.844 | 6.046 |  |
| 4.51 | passed | 1.098 | 1.302 |  |
| 4.52 | passed | 1.603 | 1.812 |  |
| 4.53 | passed | 0.922 | 1.138 |  |
| 4.55 | passed | 1.219 | 1.430 |  |
| 4.56 | passed | 8.511 | 8.743 |  |
| 4.57 | passed | 37.220 | 37.437 |  |
| 4.58 | passed | 78.187 | 78.414 |  |
| 4.59 | passed | 37.026 | 37.259 |  |
| 4.60 | passed | 11.650 | 11.953 |  |
| 4.61 | passed | 92.641 | 92.856 |  |
| 4.63 | passed | 11.496 | 11.747 |  |
| 4.64 | passed | 16.540 | 16.758 |  |
| 4.67 | passed | 6.668 | 6.877 |  |
| 4.68 | passed | 5.756 | 5.972 |  |
| 4.69 | passed | 49.053 | 49.288 |  |
| 4.70 | passed | 41.534 | 41.768 |  |
| 4.75 | passed | 6.677 | 6.887 |  |
| 4.76 | passed | 6.656 | 6.866 |  |
| 4.77 | passed | 10.715 | 10.929 |  |
| 4.78 | passed | 8.624 | 8.837 |  |
| 4.79 | passed | 32.066 | 32.276 |  |
| 4.80 | passed | 15.603 | 15.818 |  |
| 5.2 | passed | 12.661 | 12.898 |  |
| 5.3 | passed | 12.998 | 13.212 |  |
| 5.4 | passed | 14.621 | 14.836 |  |
| 5.6 | passed | 35.300 | 35.526 |  |
| 5.7 | passed | 14.817 | 15.036 |  |
| 5.8 | passed | 11.465 | 11.687 |  |
| 5.9 | passed | 11.443 | 11.664 |  |
| 5.10 | passed | 11.890 | 12.133 |  |
| 5.11 | passed | 11.691 | 11.902 |  |
| 5.12 | passed | 11.524 | 11.736 |  |
| 5.13 | passed | 11.413 | 11.630 |  |
| 5.14 | passed | 14.370 | 14.590 |  |
| 5.15 | passed | 12.066 | 12.284 |  |
| 5.16 | passed | 11.462 | 11.667 |  |
| 5.17 | passed | 11.574 | 11.795 |  |
| 5.18 | passed | 11.377 | 11.594 |  |
| 5.19 | passed | 11.518 | 11.730 |  |
| 5.21 | passed | 17.163 | 17.377 |  |
| 5.22 | passed | 12.961 | 13.182 |  |
| 5.23 | passed | 18.075 | 18.288 |  |
| 5.24 | passed | 19.377 | 19.599 |  |
| 5.25 | passed | 19.847 | 20.060 |  |
| 5.28 | passed | 23.734 | 23.939 |  |
| 5.30 | passed | 17.621 | 17.849 |  |
| 5.32 | passed | 17.252 | 17.474 |  |
| 5.36 | passed | 14.350 | 14.566 |  |
| 5.37 | passed | 13.591 | 13.804 |  |
| 5.38 | passed | 12.131 | 12.355 |  |
| 5.39 | passed | 11.319 | 11.532 |  |
| 5.40 | passed | 13.957 | 14.168 |  |
| 5.41 | passed | 11.242 | 11.455 |  |
| 5.42 | passed | 14.419 | 14.632 |  |
| 5.43 | passed | 22.982 | 23.198 |  |
| 5.44 | passed | 14.104 | 14.317 |  |
| 5.47 | passed | 26.321 | 26.535 |  |
| 5.48 | passed | 13.238 | 13.445 |  |
| 5.49 | passed | 14.072 | 14.273 |  |
| 5.50 | passed | 444.746 | 444.978 |  |
| 5.52 | passed | 15.752 | 15.973 |  |

## Safari: examples

Full-campaign record: Safari 26.6.2, 2026-11-23T11:07:09.230Z to 2026-11-23T11:31:16.053Z.

Records are partial, stale or from multiple runs; no complete-campaign claim.

Targeted follow-up: Safari 26.6.2, 6/6 checks, 2026-11-23T16:10:05.457Z to 2026-11-23T16:11:21.435Z.

Measured Run total: 619.478 s across 119 recorded timings.

Statuses: passed: 108, equivalent: 7, exercise-result: 3, expected-error: 1.

| Example | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| example-001 | passed | 6.191 | 8.335 |  |
| example-002 | passed | 6.030 | 8.109 |  |
| example-003 | passed | 5.458 | 8.234 |  |
| example-004 | passed | 5.463 | 8.288 |  |
| example-005 | passed | 4.424 | 8.176 |  |
| example-006 | passed | 4.461 | 8.391 |  |
| example-007 | passed | 3.230 | 8.404 |  |
| example-008 | passed | 3.307 | 8.497 |  |
| example-009 | passed | 2.899 | 8.664 |  |
| example-010 | passed | 1.568 | 8.653 |  |
| example-011 | passed | 1.114 | 8.831 |  |
| example-012 | passed | 9.911 | 11.955 |  |
| example-013 | passed | 4.934 | 6.976 |  |
| example-014 | passed | 4.182 | 6.648 |  |
| example-015 | passed | 3.958 | 6.723 |  |
| example-016 | equivalent | 3.334 | 6.773 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-017 | passed | 2.919 | 6.942 |  |
| example-018 | passed | 2.227 | 6.843 |  |
| example-019 | passed | 2.781 | 7.604 |  |
| example-020 | passed | 2.666 | 7.894 |  |
| example-021 | passed | 1.225 | 7.101 |  |
| example-022 | passed | 0.988 | 7.390 |  |
| example-023 | passed | 0.378 | 8.520 |  |
| example-024 | passed | 0.436 | 10.146 |  |
| example-025 | passed | 1.581 | 2.234 |  |
| example-026 | passed | 0.881 | 2.346 |  |
| example-027 | passed | 0.744 | 2.395 |  |
| example-028 | passed | 0.821 | 2.802 |  |
| example-029 | passed | 0.789 | 2.663 |  |
| example-030 | passed | 15.553 | 17.976 |  |
| example-031 | passed | 10.581 | 14.568 |  |
| example-032 | passed | 9.425 | 13.081 |  |
| example-033 | passed | 8.639 | 13.177 |  |
| example-034 | passed | 7.484 | 28.237 |  |
| example-035 | passed | 7.242 | 27.950 |  |
| example-036 | passed | 5.516 | 27.328 |  |
| example-037 | passed | 2.479 | 27.284 |  |
| example-038 | passed | 8.226 | 13.939 |  |
| example-039 | passed | 7.933 | 14.996 |  |
| example-040 | passed | 1.758 | 27.679 |  |
| example-041 | passed | 6.975 | 26.790 |  |
| example-042 | passed | 7.368 | 14.044 |  |
| example-043 | passed | 3.664 | 27.718 |  |
| example-044 | passed | 1.649 | 27.686 |  |
| example-045 | passed | 6.779 | 14.038 |  |
| example-046 | passed | 0.590 | 27.647 |  |
| example-047 | passed | 5.915 | 14.659 |  |
| example-048 | passed | 5.025 | 13.633 |  |
| example-049 | passed | 3.327 | 13.492 |  |
| example-050 | passed | 3.458 | 14.103 |  |
| example-051 | passed | 1.931 | 13.965 |  |
| example-052 | passed | 6.119 | 20.372 |  |
| example-053 | passed | 2.504 | 14.312 |  |
| example-054 | passed | 2.006 | 17.866 |  |
| example-055 | passed | 1.180 | 3.518 |  |
| example-056 | passed | 1.226 | 3.671 |  |
| example-057 | passed | 0.869 | 3.792 |  |
| example-058 | passed | 0.267 | 1.974 |  |
| example-059 | passed | 2.009 | 2.915 |  |
| example-060 | passed | 1.308 | 3.261 |  |
| example-061 | passed | 0.979 | 2.875 |  |
| example-062 | passed | 0.832 | 4.346 |  |
| example-063 | passed | 0.441 | 4.181 |  |
| example-064 | passed | 0.444 | 4.001 |  |
| example-065 | passed | 0.864 | 2.616 |  |
| example-066 | passed | 0.878 | 3.408 |  |
| example-067 | passed | 0.908 | 4.384 |  |
| example-068 | passed | 0.284 | 1.799 |  |
| example-069 | passed | 0.378 | 1.166 |  |
| example-070 | passed | 0.199 | 1.041 |  |
| example-071 | exercise-result | 8.293 | 9.761 |  |
| example-072 | exercise-result | 8.869 | 11.682 |  |
| example-073 | passed | 7.777 | 12.540 |  |
| example-074 | passed | 7.412 | 12.110 |  |
| example-075 | passed | 1.098 | 15.301 |  |
| example-076 | passed | 7.003 | 11.524 |  |
| example-077 | passed | 7.962 | 13.833 |  |
| example-078 | passed | 4.968 | 12.080 |  |
| example-079 | passed | 4.721 | 12.291 |  |
| example-080 | passed | 3.306 | 13.231 |  |
| example-081 | passed | 3.196 | 11.749 |  |
| example-082 | expected-error | 1.945 | 12.735 | Error: Contradiction |
| example-083 | passed | 1.922 | 13.351 |  |
| example-084 | passed | 3.128 | 15.829 |  |
| example-085 | passed | 0.609 | 3.237 |  |
| example-086 | passed | 8.969 | 11.430 |  |
| example-087 | passed | 22.492 | 26.084 |  |
| example-088 | equivalent | 4.175 | 10.815 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-089 | equivalent | 3.548 | 11.695 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-090 | passed | 3.639 | 9.210 |  |
| example-091 | equivalent | 4.128 | 10.941 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-092 | equivalent | 33.487 | 42.601 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-093 | passed | 1.471 | 5.602 |  |
| example-094 | passed | 3.137 | 6.256 |  |
| example-095 | passed | 1.135 | 2.350 |  |
| example-096 | exercise-result | 0.638 | 3.356 |  |
| example-097 | passed | 1.457 | 4.000 |  |
| example-098 | passed | 31.353 | 33.776 |  |
| example-099 | equivalent | 32.073 | 35.801 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-100 | passed | 5.843 | 11.453 |  |
| example-101 | passed | 7.910 | 11.864 |  |
| example-102 | passed | 8.409 | 11.564 |  |
| example-103 | passed | 13.324 | 18.826 |  |
| example-104 | passed | 9.104 | 15.727 |  |
| example-105 | passed | 3.659 | 9.348 |  |
| example-106 | passed | 2.345 | 10.403 |  |
| example-107 | passed | 2.887 | 10.727 |  |
| example-108 | passed | 10.241 | 14.581 |  |
| example-109 | passed | 6.970 | 12.131 |  |
| example-110 | passed | 29.044 | 33.645 |  |
| example-111 | passed | 0.813 | 7.214 |  |
| example-112 | equivalent | 9.750 | 11.695 | Same values and structure; Scheme printing, spacing or printed numeric rounding differs. |
| example-113 | passed | 0.508 | 10.594 |  |
| example-114 | passed | 7.499 | 12.636 |  |
| example-115 | passed | 8.152 | 12.156 |  |
| example-116 | passed | 6.438 | 11.350 |  |
| example-117 | passed | 7.308 | 12.296 |  |
| example-118 | passed | 5.561 | 13.329 |  |
| example-119 | passed | 5.690 | 14.196 |  |

## Safari: solutions

Full-campaign record: Safari 26.6.2, 2026-11-23T11:31:16.054Z to 2026-11-23T13:15:33.173Z.

Records are partial, stale or from multiple runs; no complete-campaign claim.

Targeted follow-up: Safari 26.6.2, 3/3 checks, 2026-11-23T15:31:32.328Z to 2026-11-23T15:35:54.718Z.

Measured Run total: 2143.614 s across 257 recorded timings.

| Exercise | Result | Run (s) | Total check (s) | Detail |
| --- | --- | ---: | ---: | --- |
| 1.2 | passed | 0.705 | 3.601 |  |
| 1.3 | passed | 0.324 | 0.754 |  |
| 1.7 | passed | 0.215 | 0.717 |  |
| 1.8 | passed | 0.465 | 0.811 |  |
| 1.11 | passed | 0.451 | 0.793 |  |
| 1.12 | passed | 0.476 | 0.824 |  |
| 1.16 | passed | 1.048 | 1.764 |  |
| 1.17 | passed | 0.513 | 0.984 |  |
| 1.18 | passed | 0.326 | 0.649 |  |
| 1.19 | passed | 0.156 | 0.612 |  |
| 1.22 | passed | 0.473 | 0.735 |  |
| 1.23 | passed | 0.393 | 0.759 |  |
| 1.24 | passed | 1.512 | 1.821 |  |
| 1.27 | passed | 7.395 | 7.822 |  |
| 1.28 | passed | 0.990 | 3.086 |  |
| 1.29 | passed | 0.845 | 1.538 |  |
| 1.30 | passed | 0.546 | 0.978 |  |
| 1.31 | passed | 0.737 | 1.233 |  |
| 1.32 | passed | 0.374 | 1.115 |  |
| 1.33 | passed | 0.430 | 1.549 |  |
| 1.35 | passed | 0.282 | 1.170 |  |
| 1.36 | passed | 2.774 | 3.307 |  |
| 1.37 | passed | 0.443 | 1.286 |  |
| 1.38 | passed | 0.251 | 3.363 |  |
| 1.39 | passed | 0.361 | 0.708 |  |
| 1.40 | passed | 0.381 | 0.713 |  |
| 1.41 | passed | 0.370 | 0.675 |  |
| 1.42 | passed | 0.395 | 0.728 |  |
| 1.43 | passed | 0.360 | 0.671 |  |
| 1.44 | passed | 0.185 | 0.702 |  |
| 1.45 | passed | 0.546 | 0.855 |  |
| 1.46 | passed | 2.177 | 2.487 |  |
| 2.1 | passed | 0.270 | 0.853 |  |
| 2.2 | passed | 0.202 | 0.645 |  |
| 2.3 | passed | 0.367 | 0.690 |  |
| 2.4 | passed | 0.375 | 0.664 |  |
| 2.5 | passed | 0.379 | 0.672 |  |
| 2.6 | passed | 0.361 | 0.717 |  |
| 2.7 | passed | 0.344 | 0.690 |  |
| 2.8 | passed | 0.403 | 0.716 |  |
| 2.10 | passed | 0.360 | 0.657 |  |
| 2.11 | passed | 0.991 | 1.288 |  |
| 2.12 | passed | 0.500 | 0.828 |  |
| 2.14 | passed | 0.204 | 0.708 |  |
| 2.17 | passed | 0.357 | 0.662 |  |
| 2.18 | passed | 0.357 | 0.659 |  |
| 2.19 | passed | 0.587 | 0.907 |  |
| 2.20 | passed | 0.412 | 0.740 |  |
| 2.21 | passed | 0.200 | 0.664 |  |
| 2.23 | passed | 0.358 | 0.658 |  |
| 2.25 | passed | 0.338 | 0.656 |  |
| 2.27 | passed | 0.361 | 0.668 |  |
| 2.28 | passed | 0.406 | 0.704 |  |
| 2.29 | passed | 0.362 | 0.687 |  |
| 2.30 | passed | 0.213 | 0.723 |  |
| 2.31 | passed | 0.200 | 0.745 |  |
| 2.32 | passed | 0.397 | 0.810 |  |
| 2.33 | passed | 0.392 | 0.693 |  |
| 2.34 | passed | 0.221 | 1.766 |  |
| 2.35 | passed | 0.454 | 0.758 |  |
| 2.36 | passed | 0.474 | 0.818 |  |
| 2.37 | passed | 0.449 | 0.828 |  |
| 2.39 | passed | 0.381 | 0.700 |  |
| 2.40 | passed | 0.404 | 0.699 |  |
| 2.41 | passed | 0.235 | 0.810 |  |
| 2.42 | passed | 39.779 | 40.142 |  |
| 2.44 | passed | 0.266 | 3.252 |  |
| 2.45 | passed | 0.390 | 0.720 |  |
| 2.46 | passed | 0.168 | 0.637 |  |
| 2.47 | passed | 0.394 | 0.827 |  |
| 2.48 | passed | 0.404 | 0.718 |  |
| 2.49 | passed | 0.229 | 0.810 |  |
| 2.50 | passed | 0.599 | 1.232 |  |
| 2.51 | passed | 0.826 | 1.389 |  |
| 2.52 | passed | 0.746 | 1.110 |  |
| 2.54 | passed | 0.447 | 0.800 |  |
| 2.56 | passed | 0.528 | 0.911 |  |
| 2.57 | passed | 0.565 | 0.893 |  |
| 2.58 | passed | 0.529 | 1.901 |  |
| 2.59 | passed | 0.542 | 0.868 |  |
| 2.60 | passed | 0.494 | 0.802 |  |
| 2.61 | passed | 0.396 | 0.695 |  |
| 2.62 | passed | 0.335 | 0.635 |  |
| 2.65 | passed | 0.433 | 0.749 |  |
| 2.66 | passed | 0.355 | 0.686 |  |
| 2.68 | passed | 0.659 | 0.971 |  |
| 2.69 | passed | 0.605 | 0.908 |  |
| 2.73 | passed | 0.497 | 0.808 |  |
| 2.74 | passed | 0.188 | 0.703 |  |
| 2.75 | passed | 0.447 | 0.723 |  |
| 2.78 | passed | 0.374 | 0.682 |  |
| 2.79 | passed | 0.485 | 0.813 |  |
| 2.80 | passed | 0.714 | 1.034 |  |
| 2.81 | passed | 0.725 | 1.056 |  |
| 2.82 | passed | 1.701 | 2.021 |  |
| 2.83 | passed | 0.353 | 0.760 |  |
| 2.84 | passed | 0.300 | 0.765 |  |
| 2.85 | passed | 0.843 | 1.369 |  |
| 2.86 | passed | 0.633 | 0.964 |  |
| 2.87 | passed | 0.417 | 0.736 |  |
| 2.88 | passed | 0.747 | 1.069 |  |
| 2.89 | passed | 0.390 | 0.714 |  |
| 2.90 | passed | 0.686 | 1.369 |  |
| 2.91 | passed | 1.554 | 1.972 |  |
| 2.92 | passed | 1.286 | 1.741 |  |
| 2.93 | passed | 2.490 | 2.935 |  |
| 2.94 | passed | 5.184 | 7.136 |  |
| 2.95 | passed | 12.551 | 13.341 |  |
| 2.96 | passed | 14.264 | 15.044 |  |
| 2.97 | passed | 16.777 | 19.418 |  |
| 3.1 | passed | 0.455 | 1.033 |  |
| 3.2 | passed | 0.309 | 1.108 |  |
| 3.3 | passed | 0.357 | 0.843 |  |
| 3.4 | passed | 0.363 | 0.626 |  |
| 3.5 | passed | 21.628 | 21.935 |  |
| 3.6 | passed | 0.200 | 2.921 |  |
| 3.7 | passed | 0.345 | 0.630 |  |
| 3.8 | passed | 0.357 | 0.611 |  |
| 3.17 | passed | 0.359 | 0.614 |  |
| 3.18 | passed | 0.350 | 0.614 |  |
| 3.19 | passed | 0.327 | 0.589 |  |
| 3.21 | passed | 0.424 | 0.682 |  |
| 3.22 | passed | 0.399 | 0.666 |  |
| 3.23 | passed | 0.525 | 0.789 |  |
| 3.24 | passed | 0.360 | 0.630 |  |
| 3.25 | passed | 0.812 | 1.285 |  |
| 3.26 | passed | 0.193 | 0.666 |  |
| 3.28 | passed | 0.411 | 0.691 |  |
| 3.29 | passed | 0.583 | 0.854 |  |
| 3.30 | passed | 2.408 | 2.678 |  |
| 3.33 | passed | 0.890 | 1.367 |  |
| 3.35 | passed | 0.502 | 0.875 |  |
| 3.37 | passed | 0.871 | 1.183 |  |
| 3.47 | passed | 0.390 | 0.693 |  |
| 3.48 | passed | 0.484 | 0.742 |  |
| 3.50 | passed | 0.541 | 0.991 |  |
| 3.54 | passed | 0.691 | 1.035 |  |
| 3.55 | passed | 0.348 | 0.810 |  |
| 3.56 | passed | 1.189 | 1.481 |  |
| 3.59 | passed | 1.133 | 1.655 |  |
| 3.60 | passed | 4.457 | 4.792 |  |
| 3.61 | passed | 2.857 | 3.364 |  |
| 3.62 | passed | 7.076 | 8.159 |  |
| 3.64 | passed | 0.790 | 4.906 |  |
| 3.65 | passed | 2.789 | 3.313 |  |
| 3.67 | passed | 3.227 | 4.689 |  |
| 3.69 | passed | 5.032 | 5.858 |  |
| 3.70 | passed | 0.815 | 1.689 |  |
| 3.71 | passed | 6.634 | 8.199 |  |
| 3.72 | passed | 10.931 | 14.068 |  |
| 3.73 | passed | 1.101 | 1.611 |  |
| 3.74 | passed | 0.784 | 1.201 |  |
| 3.75 | passed | 0.499 | 0.926 |  |
| 3.76 | passed | 0.934 | 1.240 |  |
| 3.77 | passed | 0.833 | 1.160 |  |
| 3.78 | passed | 0.720 | 1.081 |  |
| 3.79 | passed | 0.330 | 0.821 |  |
| 3.80 | passed | 0.508 | 0.988 |  |
| 3.81 | passed | 0.446 | 0.756 |  |
| 3.82 | passed | 30.931 | 31.265 |  |
| 4.1 | passed | 1.531 | 4.795 |  |
| 4.2 | passed | 0.741 | 1.646 |  |
| 4.3 | passed | 0.719 | 1.533 |  |
| 4.4 | passed | 0.649 | 1.552 |  |
| 4.5 | passed | 0.751 | 1.593 |  |
| 4.6 | passed | 0.851 | 1.638 |  |
| 4.7 | passed | 0.804 | 1.638 |  |
| 4.8 | passed | 1.398 | 2.259 |  |
| 4.9 | passed | 1.470 | 2.556 |  |
| 4.10 | passed | 0.648 | 1.644 |  |
| 4.11 | passed | 0.761 | 1.616 |  |
| 4.12 | passed | 0.706 | 1.494 |  |
| 4.13 | passed | 0.832 | 1.615 |  |
| 4.17 | passed | 1.946 | 2.797 |  |
| 4.21 | passed | 1.677 | 2.944 |  |
| 4.22 | passed | 0.863 | 2.160 |  |
| 4.23 | passed | 0.765 | 2.320 |  |
| 4.25 | passed | 3.818 | 4.668 |  |
| 4.27 | passed | 0.678 | 2.164 |  |
| 4.29 | passed | 0.938 | 1.873 |  |
| 4.30 | passed | 0.938 | 1.860 |  |
| 4.32 | passed | 0.907 | 1.754 |  |
| 4.33 | passed | 0.666 | 1.545 |  |
| 4.34 | passed | 0.673 | 1.534 |  |
| 4.35 | passed | 0.720 | 1.600 |  |
| 4.36 | passed | 32.371 | 33.211 |  |
| 4.37 | passed | 25.769 | 29.055 |  |
| 4.39 | passed | 25.617 | 28.605 |  |
| 4.40 | passed | 0.835 | 3.891 |  |
| 4.41 | passed | 0.754 | 1.580 |  |
| 4.42 | passed | 24.394 | 25.260 |  |
| 4.43 | passed | 24.331 | 27.199 |  |
| 4.44 | passed | 8.574 | 11.570 |  |
| 4.45 | passed | 50.469 | 53.431 |  |
| 4.49 | passed | 6.358 | 9.682 |  |
| 4.50 | passed | 5.410 | 8.714 |  |
| 4.51 | passed | 1.218 | 2.945 |  |
| 4.52 | passed | 1.884 | 3.184 |  |
| 4.53 | passed | 1.074 | 3.082 |  |
| 4.55 | passed | 1.286 | 2.566 |  |
| 4.56 | passed | 10.548 | 12.045 |  |
| 4.57 | passed | 45.317 | 49.134 |  |
| 4.58 | passed | 93.568 | 96.657 |  |
| 4.59 | passed | 43.961 | 47.127 |  |
| 4.60 | passed | 12.188 | 14.954 |  |
| 4.61 | passed | 114.433 | 117.667 |  |
| 4.63 | passed | 11.810 | 14.639 |  |
| 4.64 | passed | 20.355 | 21.811 |  |
| 4.67 | passed | 6.044 | 9.552 |  |
| 4.68 | passed | 6.786 | 8.567 |  |
| 4.69 | passed | 55.688 | 57.635 |  |
| 4.70 | passed | 47.297 | 50.123 |  |
| 4.75 | passed | 6.734 | 10.284 |  |
| 4.76 | passed | 7.820 | 9.274 |  |
| 4.77 | passed | 10.811 | 13.724 |  |
| 4.78 | passed | 9.924 | 11.358 |  |
| 4.79 | passed | 36.809 | 39.696 |  |
| 4.80 | passed | 15.691 | 18.971 |  |
| 5.2 | passed | 17.440 | 19.913 |  |
| 5.3 | passed | 17.269 | 19.523 |  |
| 5.4 | passed | 17.579 | 20.123 |  |
| 5.6 | passed | 41.410 | 44.343 |  |
| 5.7 | passed | 19.176 | 20.551 |  |
| 5.8 | passed | 14.395 | 17.165 |  |
| 5.9 | passed | 15.386 | 17.029 |  |
| 5.10 | passed | 14.596 | 17.566 |  |
| 5.11 | passed | 15.444 | 17.047 |  |
| 5.12 | passed | 14.137 | 17.146 |  |
| 5.13 | passed | 15.463 | 16.969 |  |
| 5.14 | passed | 17.213 | 20.212 |  |
| 5.15 | passed | 15.222 | 18.125 |  |
| 5.16 | passed | 15.230 | 16.852 |  |
| 5.17 | passed | 14.221 | 17.172 |  |
| 5.18 | passed | 15.141 | 16.674 |  |
| 5.19 | passed | 13.384 | 16.685 |  |
| 5.21 | passed | 20.210 | 23.205 |  |
| 5.22 | passed | 17.714 | 19.174 |  |
| 5.23 | passed | 8.996 | 9.256 |  |
| 5.24 | passed | 80.943 | 83.943 |  |
| 5.25 | passed | 79.163 | 81.705 |  |
| 5.28 | passed | 31.628 | 34.522 |  |
| 5.30 | passed | 25.461 | 28.414 |  |
| 5.32 | passed | 26.231 | 28.513 |  |
| 5.36 | passed | 18.620 | 21.711 |  |
| 5.37 | passed | 16.836 | 20.086 |  |
| 5.38 | passed | 15.749 | 18.593 |  |
| 5.39 | passed | 15.277 | 16.889 |  |
| 5.40 | passed | 18.490 | 21.714 |  |
| 5.41 | passed | 14.511 | 17.873 |  |
| 5.42 | passed | 19.565 | 21.290 |  |
| 5.43 | passed | 29.619 | 33.108 |  |
| 5.44 | passed | 18.227 | 21.269 |  |
| 5.47 | passed | 39.237 | 42.478 |  |
| 5.48 | passed | 18.123 | 20.000 |  |
| 5.49 | passed | 18.633 | 21.483 |  |
| 5.50 | passed | 243.692 | 243.861 |  |
| 5.52 | passed | 8.999 | 9.267 |  |
