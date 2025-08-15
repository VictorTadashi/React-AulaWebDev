const { default: Hello } = require("./Hello")

const HelloComProps = (props) => {
    return(
        <>
        <h1>Hello, {props.name}</h1>
        <Hello />
        </>
    )
}

export default HelloComProps