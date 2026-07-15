import "./components.css";

export interface AnchorType {
    name: string,
    url: string,
}

export function Anchor({name, url}: AnchorType) {
    return <a href={url} class="anchor">{name}</a>
}
