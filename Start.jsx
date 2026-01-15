export default function Start(props) {

    return (
        <section className="start-page">
            <h1>Quizzical</h1>
            <p>Some description if needed</p>
            <button onClick={props.start}>Start quiz</button>
        </section>
    )
}