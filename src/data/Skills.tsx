import type { ReactNode } from "preact/compat"

export interface SkillType {
    name: ReactNode,
    details?: ReactNode | SkillType[],
    // а не кринж ли, json с jsx
    // jsonx, jsxon
}

function S(name: ReactNode, details?: ReactNode | SkillType[]): SkillType {
    // aka skill factory
    // omg
    return {name, details};
}

export default [
    S(<>Linux</>, <>основная ОС</>),
    S(<>Теория</>, [
        S(<>Математика</>, <>линал, матанализ, численные вычисления</>),
        S(<>Базовые структуры данных и алгоритмы</>),
        S(<>Сети</>, <>базовое понимание TCP, UDP, HTTP</>),
    ]),
    S(<>Языки программирования</>, [
        S(<>C/C++</>, <>при всём богатстве языка претендую лишь на звание начинающего</>),
        S(<>Python</>, <>простые скрипты</>),
        S(<>Java, JS</>),
        S(<>Lua, TS, Go</>, <>изучаются</>),
    ]),
] satisfies SkillType[]
