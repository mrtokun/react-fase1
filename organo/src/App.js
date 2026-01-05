
import { useState } from 'react';
import Banner from './componentes/Banner';

import Formulario from './componentes/Formulario';
import Equipe from './componentes/Equipe';


function App() {

  const times = [
    {
      nome: 'Programação',
      corPrimaria: '#57C278',
      corSecundaria:'#D9F7E9'
    },
    {
      nome: 'Front-End',
      corPrimaria: '#82CFFA',
      corSecundaria:'#E8F8FF'
    },
    {
      nome: 'Data Science',
      corPrimaria: '#A6D157',
      corSecundaria:'#F0F8E2'
    },
    {
      nome: 'Devops',
      corPrimaria: '#E06B69',
      corSecundaria:'#FDE7E8'
    },
    {
      nome: 'Ux e Design',
      corPrimaria: '#DB6EBF',
      corSecundaria:'#FAE9F5'
    },
    {
      nome: 'Bangue',
      corPrimaria: '#FFBA05',
      corSecundaria:'#FFF5D9'
    }                       
  ]

  const [colaboradores, setColaboradores] = useState([]);

  const adicionarColaborador = (colaborador) => {
    // setColaborador(colaborador)
    console.log(colaborador);
    // Não posso fazer o push abaixo porque a variável é para somente leitura!
    // colaboradores.push(colaborador);
    // Deve-se então utilizar-se o método apropriado
    setColaboradores([...colaboradores, colaborador]);
  }

  return (
    <div className="App">
      <Banner />
      <Formulario nomeDasEquipes={times.map(time => time.nome)} cadastrarColaborador={colaborador => adicionarColaborador(colaborador)}/>
      {/* <Formulario cadastrarColaborador={adicionarColaborador}/> */}
      {times.map(equipe => <Equipe 
        key={equipe.nome} 
        nome={equipe.nome} 
        corPrimaria={equipe.corPrimaria} 
        corSecundaria={equipe.corSecundaria}
        paramColaboradores={colaboradores.filter(colaborador => colaborador.time === equipe.nome)}
      />)}

    </div>
  );
}

export default App;
