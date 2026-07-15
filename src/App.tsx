import type { ReactNode } from "preact/compat";
import "./app.css";
import { Anchor } from "./components/Anchor";
import { Card } from "./components/Card";
import { Contacts } from "./components/Contacts";
import { List } from "./components/List";
import { Pane } from "./components/Pane";
import { Title } from "./components/Title";
import contacts from "./data/Contacts";
import projects from "./data/Projects";
import type { SkillType } from "./data/Skills";
import skills from "./data/Skills";

export function App() {
    const leftCardTitle = <Title>
        <h1>Celetrawaza</h1>
        <p>aka hiroyo_nzt</p>
    </Title>

    const centerCardTitle = <Title>
        <h1 class="align-left">Информация</h1>
    </Title>

    const contactsTitle = <span>Контакты</span>

    function skillsToList(skills: SkillType[]): ReactNode {
        return <List items={skills.map(skill => {
            const hasDetails = skill.details != null;
            return <>
                <span class="skillName">{skill.name}</span>{hasDetails && (
                    (skill.details instanceof Array)
                    ? <>:{skillsToList(skill.details)}</>
                    : <> - {skill.details}</>
                )}
            </>
        })}/>
    }

    const mainInfo = <>
        <p>
            Сайт-портфолио (а может даже резюме) одного рандомного программиста, <span class="hj">слишком поздно задумавшегося о поиске работы</span>.
            <br/>
            Здесь опубликованы активные веб-проекты (доступные через браузер), остальные проекты публикуются на GitHub.
        </p>
        <h2>Проекты</h2>
        <List items={
            projects.map(p => <>
                <Anchor name={p.link.name} url={p.link.url}/> - {p.description}
            </>)
        }></List>
        <h2>Навыки</h2>
        {skillsToList(skills)}
    </>

    return (<>
        <div class="content">
            <Pane className="left">
                <Card>
                    {leftCardTitle}
                    <Contacts title={contactsTitle} contacts={contacts}/>
                </Card>
            </Pane>
            <Pane className="center">
                <Card>
                    {centerCardTitle}
                    {mainInfo}
                </Card>
            </Pane>
        </div>
    </>);
}
