// Move the in-blog ad bar into the middle of the article body.
// The ad is rendered after .bard by Antlers, then relocated here so it
// sits BETWEEN top-level sections (never between a heading and its content).
// Rule: snap to the nearest H2 at or after the halfway point, and insert
// the ad immediately before it. Falls back to post-mid insertion if no H2
// is found after the midpoint.

function isHeading(node) {
    return node && /^H[1-6]$/.test(node.tagName || '');
}

function moveBlogAdBar() {
    const host = document.querySelector('.bard[data-ad-host]');
    const ad = document.querySelector('.blog-ad-bar');
    if (!host || !ad) return;
    if (host.contains(ad)) return;

    const blocks = Array.from(host.children);
    if (blocks.length < 2) {
        host.appendChild(ad);
        return;
    }

    const midIndex = Math.floor(blocks.length / 2);

    // Prefer the next H2 at or after the midpoint - lands the ad cleanly
    // between sections rather than between a heading and its paragraph.
    for (let i = midIndex; i < blocks.length; i++) {
        if (isHeading(blocks[i])) {
            blocks[i].before(ad);
            return;
        }
    }

    // Fallback: no heading after the midpoint, insert after the mid block.
    blocks[midIndex].after(ad);
}

document.addEventListener('DOMContentLoaded', moveBlogAdBar);
