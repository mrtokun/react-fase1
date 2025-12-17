import {Banner} from './Banner'

// Essa forma de montar o index.js tem a vantagem sobre o CampoTexto/index.js pois aqui se escolhe o que ficará visível através do export. No caso do CampoTexto/index.js que é o CampoTexto.js renomeado, tudo que era do componente CampoTexto.js ficou visível.
// Tudo isso para se evitar que no App.js, fique duplicado o nome do componente. ex: import CampoTexto from './componentes/Banner/Banner';
export default Banner;