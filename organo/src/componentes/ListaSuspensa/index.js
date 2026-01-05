import './ListaSuspensa.css'

const ListaSuspensa = (props) => {
    // console.log(props.itens);
    //No select, foi utilizado o método map para retornar cada item transformado na tag option. O método foreach não serviria porque não retorna nada e precisamos de algo para popular o select.
    // Toda collection javascript possui o método map para retornar o conteúdo. Ex: [].map

    const aoDigitar = (evento) => {
        props.aoAlterar(evento.target.value);
    }

    return (
        <div className="lista-suspensa">
            <label>{props.label}</label>
            <select onChange={aoDigitar} required={props.required} value={props.valor}>
                {props.itens.map(item => {
                    return <option key={item}>{item}</option>
                })}
                
            </select>
        </div>

    )
}

export default ListaSuspensa