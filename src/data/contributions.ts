/**
 * Curated upstream performance pull requests.
 *
 * One hand-edited entry per PR; the site derives counts, project tabs and
 * highlight cards from this list. Only performance-motivated upstream PRs
 * belong here. Entries render in the order listed, and entries marked
 * `featured` become the highlight cards in that same order.
 */
export type ContributionStatus = "merged" | "open" | "closed";

export interface Contribution {
  /** Display label used for project tabs and row metadata (e.g. "simdutf"). */
  project: string;
  /** GitHub repository in owner/name format. */
  repo: string;
  /** Pull request number. */
  prNumber: number;
  title: string;
  url: string;
  /** Right-side measured summary: before → after reading · delta. */
  win: string;
  /** Large highlight-card delta ("−71.3%", or "tied"). */
  delta: string;
  /** Highlight-card metric label. */
  maxLabel: string;
  /** Highlight-card before → after reading. */
  reading: string;
  status: ContributionStatus;
  /** PR creation date (YYYY-MM-DD). */
  date: string;
  /** Selected for the highlight cards. */
  featured?: boolean;
}

export const contributions: Contribution[] = [
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1137,
    title: "arm64: use generic implementation of utf8_length_from_utf32",
    url: "https://github.com/simdutf/simdutf/pull/1137",
    win: "3.514 → 8.28 GB/s · +135.6%",
    delta: "+135.6%",
    maxLabel: "utf8_length_from_utf32+arm64, emoji.txt",
    reading: "3.514 → 8.28 GB/s",
    status: "merged",
    date: "2026-12-12",
    featured: true,
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1158,
    title: "arm64: encode base64 lines without memmove",
    url: "https://github.com/simdutf/simdutf/pull/1158",
    win: "13.77 → 24.08 GB/s · +74.9%",
    delta: "+74.9%",
    maxLabel: "base64 encode with lines",
    reading: "13.77 → 24.08 GB/s",
    status: "merged",
    date: "2026-12-15",
    featured: true,
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1142,
    title: "arm64: use vertical accumulators in utf16_length_from_utf32",
    url: "https://github.com/simdutf/simdutf/pull/1142",
    win: "1,895.5 → 437.5 ns · −76.9%",
    delta: "−76.9%",
    maxLabel: "utf16_length_from_utf32, ascii 64 KiB",
    reading: "1,895.5 → 437.5 ns",
    status: "merged",
    date: "2026-12-12",
    featured: true,
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1147,
    title: "arm64: use vertical accumulators in utf8_length_from_latin1",
    url: "https://github.com/simdutf/simdutf/pull/1147",
    win: "1,125 → 322.9 ns · −71.3%",
    delta: "−71.3%",
    maxLabel: "utf8_length_from_latin1, ascii 64 KiB",
    reading: "1,125 → 322.9 ns",
    status: "merged",
    date: "2026-12-13",
    featured: true,
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1130,
    title: "Implement early exit on failure for utf32 validation",
    url: "https://github.com/simdutf/simdutf/pull/1130",
    win: "1,851.6 → 16.5 ns · −99.1%",
    delta: "−99.1%",
    maxLabel: "validate_utf32, Chinese 64 KiB, bad byte at 100",
    reading: "1,851.6 → 16.5 ns",
    status: "merged",
    date: "2026-12-11",
    featured: true,
  },
  {
    project: "simdjson",
    repo: "simdjson/simdjson",
    prNumber: 3231,
    title: "remove redundant copies in double serialization",
    url: "https://github.com/simdjson/simdjson/pull/3231",
    win: "138,486 → 64,399 ns · −53.5%",
    delta: "−53.5%",
    maxLabel: "dom_to_string/numbers.json",
    reading: "138,486 → 64,399 ns",
    status: "merged",
    date: "2026-12-14",
    featured: true,
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1148,
    title: "arm64: use chunking and rescan in validate_utf32_with_errors",
    url: "https://github.com/simdutf/simdutf/pull/1148",
    win: "1,875 → 781.2 ns · −58.3%",
    delta: "−58.3%",
    maxLabel: "validate_utf32_with_errors, valid 64 KiB",
    reading: "1,875 → 781.2 ns",
    status: "merged",
    date: "2026-12-13",
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1146,
    title: "arm64: use vertical accumulators in count_utf8",
    url: "https://github.com/simdutf/simdutf/pull/1146",
    win: "9,583 → 5,458 ns · −43%",
    delta: "−43%",
    maxLabel: "utf32_length_from_utf8, chinese.txt",
    reading: "9,583 → 5,458 ns",
    status: "merged",
    date: "2026-12-13",
  },
  {
    project: "WasmEdge",
    repo: "WasmEdge/WasmEdge",
    prNumber: 4723,
    title: "feat: implement per function compilation in jit",
    url: "https://github.com/WasmEdge/WasmEdge/pull/4723",
    win: "1,062.498 → 10.6754 ms · −99%",
    delta: "−99%",
    maxLabel: "heavy_1000 instantiation time",
    reading: "1,062.498 → 10.6754 ms",
    status: "merged",
    date: "2026-03-16",
  },
  {
    project: "WasmEdge",
    repo: "WasmEdge/WasmEdge",
    prNumber: 4621,
    title: "perf: optimise call_indirect insn",
    url: "https://github.com/WasmEdge/WasmEdge/pull/4621",
    win: "90,054.12 → 29,796.19 ms · −66.9%",
    delta: "−66.9%",
    maxLabel: "test_case.wasm, unsafe lookup version",
    reading: "90,054.12 → 29,796.19 ms",
    status: "closed",
    date: "2026-02-05",
  },
  {
    project: "fast_float",
    repo: "fastfloat/fast_float",
    prNumber: 356,
    title: "optimize fastfloat_strncasecmp",
    url: "https://github.com/fastfloat/fast_float/pull/356",
    win: "23 → 11 ns · −52.2%",
    delta: "−52.2%",
    maxLabel: "bench, size 8",
    reading: "23 → 11 ns",
    status: "merged",
    date: "2025-12-29",
  },
  {
    project: "simdjson",
    repo: "simdjson/simdjson",
    prNumber: 3285,
    title: "numberparsing: decode fraction digit remainder with SWAR",
    url: "https://github.com/simdjson/simdjson/pull/3285",
    win: "75,941.18 → 59,770 ns · −21.3%",
    delta: "−21.3%",
    maxLabel: "dom_parse_numbers",
    reading: "75,941.18 → 59,770 ns",
    status: "open",
    date: "2026-12-23",
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 926,
    title: "optimise simdutf for short strings",
    url: "https://github.com/simdutf/simdutf/pull/926",
    win: "840,503 → 102,941 ns · −87.8%",
    delta: "−87.8%",
    maxLabel: "validate_utf8 small input, size 1",
    reading: "840,503 → 102,941 ns",
    status: "open",
    date: "2026-01-23",
  },
  {
    project: "ClickHouse",
    repo: "ClickHouse/ClickHouse",
    prNumber: 117175,
    title: "replace StringHashTable based StringHashMap usage with PackedStringRef based HashMaps",
    url: "https://github.com/ClickHouse/ClickHouse/pull/117175",
    win: "0.4109 → 0.4038 s · −1.7%",
    delta: "−1.7%",
    maxLabel: "TLD 64B HIT",
    reading: "0.4109 → 0.4038 s",
    status: "merged",
    date: "2026-08-30",
  },
  {
    project: "simdutf",
    repo: "simdutf/simdutf",
    prNumber: 1138,
    title: "arm64: inline masked conversion helpers",
    url: "https://github.com/simdutf/simdutf/pull/1138",
    win: "79,833 → 67,125 ns · −15.9%",
    delta: "−15.9%",
    maxLabel: "convert_utf8_to_utf16le, english.txt",
    reading: "79,833 → 67,125 ns",
    status: "closed",
    date: "2026-12-12",
  },
  {
    project: "rizin",
    repo: "rizinorg/rizin",
    prNumber: 6396,
    title: "Implement neon based hash table lookup",
    url: "https://github.com/rizinorg/rizin/pull/6396",
    win: "32.326 → 27.543 ms · −14.8%",
    delta: "−14.8%",
    maxLabel: "[HtUU] lookup",
    reading: "32.326 → 27.543 ms",
    status: "closed",
    date: "2026-05-23",
  },
];
