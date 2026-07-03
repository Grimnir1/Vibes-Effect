import AppLink from '../components/AppLink';

export function Button(props: { text: string; onClick: () => void }) {
    return (
        <button onClick={props.onClick} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            {props.text}
        </button>
    );
}

export function LinkButton(props: { text: string; href: string }) {
    return (
        <AppLink href={props.href} className="bg-transparent border hover:bg-white hover:text-blue-500 text-white font-bold py-2 px-4 rounded">
            {props.text}
        </AppLink>
    );
}

export function LinkButton2(props: { text: string; href: string }) {
    return (
        <AppLink href={props.href} className=" bg-white border hover:bg-transparent hover:text-white text-blue-500 font-bold py-2 px-4 rounded">
            {props.text}
        </AppLink>
    );
}
export function LinkButtonBlue(props: { text: string; href: string }) {
    return (
        <AppLink href={props.href} className=" bg-blue-700 border hover:border-blue-700  hover:bg-transparent text-white hover:text-blue-700 font-bold py-2 px-4 rounded">
            {props.text}
        </AppLink>
    );
}