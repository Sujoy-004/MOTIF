//
// mulberry32 PRNG (pure TypeScript, no dependencies)
//
// Deterministic across JS engines. Same seed → same sequence forever.
// Used for initial entity placement and any placement jitter.
//
// mulberry32 is a small, well-known 32-bit generator:
//   https://github.com/bryc/code/blob/master/jshash/PRNGs.md#mulberry32
// It relies only on Math.imul, 32-bit shifts and XOR, so it produces the
// same uint32 stream in every JavaScript engine. Output is mapped to [0, 1)
// by dividing the unsigned 32-bit result by 2^32.
//

/**
 * Create a mulberry32 PRNG with the given seed.
 * @param seed Initial seed value (32-bit integer)
 * @param seed2 Optional second seed value; defaults to 1 when omitted.
 *              Mixed into the state so both parts contribute.
 * @returns A function that returns a random number in [0, 1) when called
 */
export function mulberry32(seed: number, seed2?: number): () => number {
	// 32-bit unsigned state. XOR keeps distinct seeds distinct.
	let a = ((seed >>> 0) ^ Math.imul((seed2 ?? 1) >>> 0, 0x9e3779b9)) >>> 0;

	return function () {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t = (t + Math.imul(t ^ (t >>> 7), t | 61)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}
