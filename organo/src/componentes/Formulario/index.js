import { useState } from "react";
import Botao from "../Botao";
import CampoTexto from "../CampoTexto";
import ListaSuspensa from "../ListaSuspensa";
import "./Formulario.css";

const Formulario = (props) => {



    // const aoSalvar = () =>{
    //   console.log('Form submetido')
    // }

    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');
    const [imagem, setImagem] = useState('');
    const [time, setTime] = useState('');


    const aoSalvar = (evento) =>{
      evento.preventDefault()
      console.log(`Form submetido => ${nome}`, cargo, imagem, time);
      props.cadastrarColaborador({
        nome: nome,
        cargo: cargo,
        imagem: imagem,
        time: time
      });
    }    

  return (
    <section className="formulario">
      <form onSubmit={aoSalvar}>
        <h2>Preencha os dados para criar o card do colaborador</h2>
        <CampoTexto 
            obrigatorio={true} label="Nome" placeholder="Digite o seu nome" valor={nome} aoAlterar={valor => setNome(valor)}
        />
        <CampoTexto 
            obrigatorio={true} label="Cargo" placeholder="Digite o seu cargo" valor={cargo} aoAlterar={valor => setCargo(valor)}
        />
        <CampoTexto 
            label="Imagem" placeholder="Digite o endereço da imagem" valor={imagem} aoAlterar={valor => setImagem(valor)}
        />
        <ListaSuspensa 
            label="Times" itens={props.nomeDasEquipes} valor={time} aoAlterar={valor => setTime(valor)}
        />
        <Botao >
          Criar Card
        </Botao>
      </form>
    </section>
  );
};

export default Formulario;
