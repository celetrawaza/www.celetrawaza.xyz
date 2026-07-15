import { useEffect, useRef } from "preact/hooks";
import "./components.css";

interface RendererMetadata {
    requester: FrameRequestCallback,
    checker: ()=>boolean,
}

interface RendererArgs {
    canvas: HTMLCanvasElement,
    metadata: RendererMetadata,
    deltaT: DOMHighResTimeStamp, // DOMHRTS - DOMHRTS = DOMHRTS
    timestamp: DOMHighResTimeStamp,
}

export type AnimIconRenderer = (
    args: RendererArgs,
) => void;

export function AnimIcon({renderer, size = 24}: {
    renderer: AnimIconRenderer,
    size?: number,
}) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const out = <canvas
        width={size} height={size}
        class="animIcon"
        ref={canvasRef}
    />
    useEffect(() => {
        let prevTimestamp = 0;
        let stop = false;

        const checker = ()=>!stop;
        const requester = (timestamp: DOMHighResTimeStamp) => {
            renderer({
                canvas: canvasRef.current!,
                metadata: {requester, checker},
                deltaT: timestamp-prevTimestamp,
                timestamp,
            });
            prevTimestamp = timestamp;
        }
        requestAnimationFrame(requester);

        return ()=>{
            // console.log("requester cleanup");
            stop=true;
        };
    }, []);
    return out;
}

export const test_renderer: AnimIconRenderer = ({canvas, timestamp, metadata: {requester, checker}}) => {
    if (!checker()) {
        console.log("renderer stopped successfully");
        return;
    }
    const {width, height} = canvas;
    const ctx = canvas.getContext("2d")!;
    const [cx, cy] = [width/2, height/2];
    const [rx, ry] = [cx, cy];

    let offset = timestamp / 1000;

    ctx.clearRect(0,0,width,height);

    const gradient = ctx.createConicGradient(offset, cx, cy);
    gradient.addColorStop(0, 'red');
    gradient.addColorStop(0.5, 'green');
    gradient.addColorStop(1, 'blue');

    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0+offset, 2*Math.PI + offset);
    ctx.fillStyle = gradient;
    ctx.fill();

    requestAnimationFrame(requester);
}
