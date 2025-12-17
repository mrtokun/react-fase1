import './ListaSuspensa.css'

const ListaSuspensa = (props) => {
    console.log(props.itens)
    //No select, foi utilizado o método map para retornar cada item transformado na tag option. O método foreach não serviria porque não retorna nada e precisamos de algo para popular o select.
    return (
        <div>
            <label>{props.label}</label>
            <select>
                {props.itens.map(item => <option>{item}</option>)}
                
            </select>
        </div>

    )
}

export default ListaSuspensa