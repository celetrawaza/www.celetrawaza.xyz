import "./components.css";

export function Card({className, children}: {
    className?: string,
    children?: React.ReactNode
}) {
    return <div class={`card ${className || ""}`}>
        {children}
    </div>
}
