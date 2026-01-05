import Colaborador from '../Colaborador'
import './Equipe.css'

const Equipe = (props) => {
    const sectionCss = { backgroundColor: props.corSecundaria}
    const h3Css = {borderColor: props.corPrimaria}

    return (
        (props.paramColaboradores.length > 0) &&
        <section className='equipe' style={sectionCss}>
                                            <h3 style={h3Css}>{props.nome}</h3>
                                            <div className='colaboradores'>
                                                {props.paramColaboradores.map( colaborador => <Colaborador key={colaborador.nome} nome={colaborador.nome} cargo={colaborador.cargo} imagem={colaborador.imagem}  /> )}
                                            </div>
                                        </section>
                              
    )
}
  
export default Equipe