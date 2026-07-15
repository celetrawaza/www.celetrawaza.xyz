import "./components.css";

export function Pane({className, children}: {
    className?: string,
    children?: React.ReactNode
}) {
    return <div class={`pane ${className || ""}`}>
        {children}
    </div>
}
