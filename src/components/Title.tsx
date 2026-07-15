import "./components.css";

export function Title({children}: {
    children?: React.ReactNode
}) {
    return <>
        <div class={`title`}>
            {children}
        <hr/>
        </div>
    </>
}
