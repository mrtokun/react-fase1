import './Botao.css'

// No html vanilla, o tratamento do botão submit seria algo assim:
// const form = document.querySelector('form')
// form.onsubmit = () ...

// Já com React é feito o seguinte:
// Em Formulario/index.js na tag <form onSubmit>

const Botao = (props) => {
    return (
        <button className='botao'>
            {props.children}
        </button>
    )
}

export default Botao