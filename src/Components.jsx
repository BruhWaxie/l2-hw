export function Greeting({name}) {
    return (
        <h1>Привіт, {name}!</h1>
    )
}

export function Message({text}) {
    return (
        <p>{text}</p>
    )
}

export function Button({onClick}) {
    return (
        <button onClick={onClick}>Button</button>
    )
}