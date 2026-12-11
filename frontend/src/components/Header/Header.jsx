import './Header.css';

function Header({ titulo }) {

    const usuario = JSON.parse(
        sessionStorage.getItem('usuario')
    );

    const inicial = usuario?.nome?.charAt(0).toUpperCase();

    return (
        <header className="main-header">

            <div className="header-title">
                <h2>{titulo}</h2>
            </div>

            <div className="header-user">

                <div className="header-avatar">
                    {inicial}
                </div>

                <div className="header-user-info">
                    <strong>{usuario?.nome}</strong>

                    <span>
                        {usuario?.perfil === 'ADMIN'
                            ? 'Administrador'
                            : 'Funcionário'}
                    </span>
                </div>

            </div>

        </header>
    );
}

export default Header;