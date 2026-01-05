import './CampoTexto.css'
// Essa forma de montar o index.js tem a desvantagem sobre o Banner/index.js pois aqui tudo que era do componente CampoTexto.js ficou visível. Porém, se se escolhe o modo do Banner/index.js que mantém o Banner.js, consegue-se escolher no Banner/index.js o que ficará visível através do export. 
// Tudo isso para se evitar que no App.js, fique duplicado o nome do componente. ex: import CampoTexto from './componentes/CampoTexto/CampoTexto';
//Por ser uma função, o JS envia os parâmetros informados (props, o nome da variável pode ser qualquer) onde ela foi instanciada para a declaração da função aqui.
const CampoTexto = (props) => {
    // console.log(props);

    const placeholderModificado = `${props.placeholder}...`;

    // Não se deve gerenciar o estado e valor de um componente da forma abaixo. Deve ser realizado da forma na linha seguinte.
    // let valor = 'Valor Inicial';



    const aoDigitar = (evento) => {
        // Não se pode atribuir diretamente o valor retornado pelo useState, deve-se utilizar a função que ele retorna, neste caso setValor
        // valor = evento.target.value;
        // setValor(evento.target.value);
        props.aoAlterar(evento.target.value);
        
    }

    return (
        <div className="campo-texto">
            <label>{props.label}</label>
            <input value = {props.valor} onChange={aoDigitar} required={props.obrigatorio} placeholder={placeholderModificado}></input>
        {/* Um valor inicial pode ser inicializado: <input value = 'Valor Inicial'... Mas então utilizaremos o componente como estado gerenciado. */}
        </div>
    )
}

export default CampoTexto