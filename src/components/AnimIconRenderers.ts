import type { AnimIconRenderer } from "./AnimIcon"

export const defaultRenderer: AnimIconRenderer = ({canvas, metadata}) => {
    if (!metadata.checker()) return;

    const ctx = canvas.getContext("2d")!;
    const {width, height} = canvas;
    const [cx, cy] = [width/2, height/2];
    const r = Math.min(cx, cy) / 3;

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2*Math.PI);
    ctx.fillStyle = "gray";
    ctx.fill();

    // no rAF because not animated
}

// export const linux: AnimIconRenderer = ({canvas, timestamp, metadata}) => {
//     if (!metadata.checker()) return;

//     const ctx = canvas.getContext("2d");
//     // todo

//     requestAnimationFrame(metadata.requester)
// }