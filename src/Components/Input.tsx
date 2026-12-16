import "./Input.css"
type InputProps = {
    label: string;
    id: string;
    placeholder: string;
    type: string | number
}


const Input = ({label, id, placeholder, type}: InputProps) => {
    return (
        <p>
        <label htmlFor={id}>{label}</label>
        <input id={id} placeholder={placeholder} type={type} />
        </p>
    )
}

export default Input