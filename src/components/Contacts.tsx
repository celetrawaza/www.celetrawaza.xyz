import "./components.css";

export interface ContactType {
    service: string,
    user: string,
    url?: string,
}

export function Contacts({contacts, title}: {
    contacts: ContactType[],
    title?: React.ReactNode,
}) {
    return <div class="contactList"><table>
        {title && <caption>{title}</caption>}
        <tbody>
            {contacts.map(contact => <tr class="contact">
                <td class="service">{contact.service}:</td>
                <td class="user">{
                    (contact.url)
                    ? <a href={contact.url}>{contact.user}</a>
                    : <span>{contact.user}</span>
                }</td>
            </tr>)}
        </tbody>
    </table></div>
}
