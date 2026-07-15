import type { ReactNode } from "preact/compat"
import type { AnchorType } from "../components/Anchor"

export interface ProjectType {
    link: AnchorType,
    description: ReactNode,
}

export default [
    {
        link: {name: "Vordl", url: "https://vordl.celetrawaza.xyz"},
        description: <>
            Калька игры Wordle (Вордли) с изменяемыми параметрами
        </>,
    },
    {
        link: {name: "Этот сайт", url: "https://celetrawaza.xyz"},
        description: <>
            Собственно данная страница
        </>
    }
] satisfies ProjectType[]
