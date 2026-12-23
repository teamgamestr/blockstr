/**
 * Kind 30762 score event template.
 *
 * Kept apart from server.js so the published tag set - including the NIP-31
 * `alt` tag - can be exercised without starting the HTTP server.
 */

/** NIP-31 alt text for a Blockstr score event. */
export function scoreAlt(score) {
  return `Game score: ${score} in blockstr`;
}

/**
 * Build the unsigned kind 30762 score event.
 *
 * Score-NIP.md requires an `alt` tag: generic Nostr clients do not know kind
 * 30762, so they show the alt text in place of the event.
 */
export function buildScoreEventTemplate({ sessionId, playerPubkey, score, difficulty, duration, blocks }) {
  return {
    kind: 30762,
    created_at: Math.floor(Date.now() / 1000),
    content: "",
    tags: [
      ["d", sessionId],
      ["p", playerPubkey],
      ["game", "blockstr"],
      ["i", "https://blockstr.io"],
      ["k", "web"],
      ["score", score.toString()],
      ["state", "final"],
      ["difficulty", difficulty],
      ["duration", duration.toString()],
      ["blocks", blocks.toString()],
      ["version", "1.0.0"],
      ["genre", "puzzle"],
      ["genre", "retro"],
      ["genre", "arcade"],
      ["alt", scoreAlt(score)]
    ]
  };
}
