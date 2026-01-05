import Colaborador from '../Colaborador'
import './Equipe.css'

const Equipe = (props) => {
    const sectionCss = { backgroundColor: props.corSecundaria}
    const h3Css = {borderColor: props.corPrimaria}

    return (
         
        <section className='equipe' style={sectionCss}>
            <h3 style={h3Css}>{props.nome}</h3>
            <Colaborador />
        </section>
    )
}
  
export default Equipe