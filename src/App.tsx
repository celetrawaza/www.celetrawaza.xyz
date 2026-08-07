import { Card } from "./components/Card";
import { Contacts } from "./components/Contacts";
import { List } from "./components/List";
import { Pane } from "./components/Pane";
import { Title } from "./components/Title";
import contacts from "./data/Contacts";
import "./app.css";

export function App() {
    const leftCardTitle = <Title>
        <h1>Celetrawaza</h1>
        <p>aka hiroyo_nzt</p>
    </Title>

    const centerCardTitle = <Title>
        <h1 class="align-left">Обо мне</h1>
    </Title>

    const contactsTitle = <span>Контакты</span>

    const mainInfo = <>
        <p>
            Сайт-портфолио (а может даже резюме) одного рандомного программиста, <span class="hj">слишком поздно задумавшегося о поиске работы</span>.
            <br/>
            Здесь опубликованы активные <a href="#projects">веб-проекты</a> (доступные через браузер), остальные проекты публикуются на GitHub.
        </p>
        <h2>Интересы</h2>
        <p>
            Имею большой интерес к математике,
            часто использую приёмы линейной алгебры и численные вычисления,
            в том числе через параллельные алгоритмы.
        </p>
        <p>
            Предпочитаю frontend-разработку
            (не означает, что обладаю дизайнерским вкусом),
            интересуюсь созданием инфраструктуры и технологиями CI/CD,
            однако другие направления разработки не вызывают затруднений.
        </p>
        <p>
            Не боюсь узнавать новое, за несколько часов конспектирования в Obsidian
            хорошо изучаю новую область.
        </p>
        <h2>Инструменты</h2>
        <p>
            Для своих проектов обычно использую <span class="bold">TypeScript, Bash, Docker</span>,
            <br/>
            разбираюсь в <span class="bold">Java, Lua, Python</span>,
            <br/>
            изучаю <span class="bold">Go и C++</span>.
        </p>
        <p>
            Работал с фреймворками, библиотеками и прочими инструментами разной направленности:
        </p>
        <List items={[
            <>Параллельные вычисления - OpenMP, CUDA, OpenCL, MPI</>,
            <>СУБД - PostgreSQL, MongoDB, SQLite, также взаимодействие через ODBC с ручным отображением, Hibernate, SQLAlchemy</>,
            <>Обработка данных - Pandas, TensorFlow</>,
            <>Математика - Numpy, Scipy, Matplotlib</>,
            <>HTTP - FastAPI и стандартные библиотеки языков, тестирование через Bruno и инструменты браузера</>,
            <>AI - чатботы для советов, локальные модели для автодополнения</>,
        ]}/>
        <h2 id="projects">Проекты</h2>
        <List items={[
            <>
                <a href="https://vordl.celetrawaza.xyz">Vordl</a> -
                Калька игры Wordle (Вордли) с изменяемыми параметрами
            </>,
            <>
                <a href="/">Этот сайт</a> -
                Собственно данная страница
            </>,
        ]}/>
        <p>
            Деплой проектов и сайта выполнен на виртуальном сервере
            в виде <a href="https://github.com/celetrawaza/celetrawaza.xyz">контейнеров</a>.
        </p>
        <p>
            На текущий момент занят портированием вузовских проектов,
            в частности по компьютерной графике и параллельным вычислениям.
        </p>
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
