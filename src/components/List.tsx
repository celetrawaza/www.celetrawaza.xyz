import type { ReactNode } from "preact/compat";
import "./components.css";

function ListItems({items}: {
    items: ReactNode[],
}) {
    return <>
        {items.map((e) => {
            // const isLast = i === arr.length - 1;
            return <li>
                {e}
                {/* {(isLast) ? "." : ";"} */}
            </li>
        })}
    </>
}

export function List({items, ordered=false}: {
    items: ReactNode[],
    ordered?: boolean,
}) {
    return (
        (ordered)
        ? <ol class="list">{ListItems({items})}</ol>
        : <ul class="list">{ListItems({items})}</ul>
    );
}
