import './CampoTexto.css'
// Essa forma de montar o index.js tem a desvantagem sobre o Banner/index.js pois aqui tudo que era do componente CampoTexto.js ficou visível. Porém, se se escolhe o modo do Banner/index.js que mantém o Banner.js, consegue-se escolher no Banner/index.js o que ficará visível através do export. 
// Tudo isso para se evitar que no App.js, fique duplicado o nome do componente. ex: import CampoTexto from './componentes/CampoTexto/CampoTexto';
//Por ser uma função, o JS envia os parâmetros informados (props, o nome da variável pode ser qualquer) onde ela foi instanciada para a declaração da função aqui.
const CampoTexto = (props) => {
    console.log(props);
    return (
        <div className="campo-texto">
            <label>{props.label}</label>
            <input placeholder={props.placeholder}></input>
        </div>
    )
}

export default CampoTexto