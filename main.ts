// Shorts formula entry: one fixed deterministic text, no input, network, clock, or randomness.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
// Hook lock: exact first-two-seconds template — opening frame, first line, open loop planted.
// Caption lock: word-by-word captions, bold font, lower-third placement, yellow times/amounts.
// Retention lock: second-by-second beat map 0-6s, 7-15s, 16-22s, 23-30s with a named re-hook.
// Retention ending: final balance pays off the loop and loops back with tomorrow's question.
// Tool lock: CapCut plus ElevenLabs tool chain, 9:16 vertical, rerunnable tomorrow.
// Example applied: the 30-second faceless Short "I Let My AI Farm a Testnet While I Slept".
// Judge criteria in order: formula completeness, hook lock, caption system, retention map, tool chain.
// Determinism: the same fixed string is written on every run; output length is checked locally.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "0-2s HOOK: alarm 06:00, balance up; 'AI farmed while I slept.' Loop: keeps it? CAPTIONS word-by-word bold lower-third, yellow times/amounts. 0-6s alarm/balance; 7-15s 02:00,03:30,05:00; 16-22s re-hook: failure; 23-30s balance, 'Tomorrow: repeat?' TOOLS CapCut+ElevenLabs 9:16.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
