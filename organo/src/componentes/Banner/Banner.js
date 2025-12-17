import './Banner.css'

export const  Banner = () => {
    //JSX - O React vai transformar o comando JSX abaixo e criar elementos DOM para serem apendidos no app.js principal.
    return (
        <header className="banner">
            <img src="/imagens/banner.png" alt="Banner principal da página do Organo"/>

        </header>
    )
}

