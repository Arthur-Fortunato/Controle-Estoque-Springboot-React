import './AuthLayout.css';

function AuthLayout({ children }) {
    return (
        <div className="login-background">
            <div className="login-container">

                <div className="login-brand">
                    <h1>NEWCOM</h1>
                    <h2>Sistema de gestão de estoque</h2>

                    <p>
                        Controle seus produtos, acompanhe movimentações
                        e gerencie seu estoque em um só lugar.
                    </p>
                </div>

                <div className="login-content">
                    {children}
                </div>

            </div>
        </div>
    );
}

export default AuthLayout;