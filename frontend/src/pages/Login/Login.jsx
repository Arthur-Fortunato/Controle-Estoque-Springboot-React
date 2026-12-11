import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import { autenticarUsuario } from '../../services/authService';

function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState('');
    const navigate = useNavigate();

    async function realizarLogin(event) {
        event.preventDefault();
        setErro('');

        try {
            const dados = await autenticarUsuario(email, senha);

            sessionStorage.setItem('token', dados.token);

            sessionStorage.setItem('usuario', JSON.stringify(dados.usuario));

            console.log('Login realizado com sucesso!');
            navigate('/dashboard');
        } catch (error) {
            setErro(error.message);
        }
    }

    return (
        <AuthLayout>
            <form className="login-form" onSubmit={realizarLogin}>

                <h2>Bem-vindo!</h2>
                <p>Acesse sua conta para continuar.</p>

                <label htmlFor="email">E-mail</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="senha">Senha</label>
                <input
                    id="senha"
                    type="password"
                    placeholder="Digite sua senha"
                    value={senha}
                    onChange={(event) => setSenha(event.target.value)}
                    required
                />

                {erro && (
                    <div className="mensagem-erro" role="alert">
                        {erro}
                    </div>
                )}
                
                <button type="submit">Entrar</button>

                <p className="register-link">
                    Não possui uma conta?{' '}
                    <Link to="/register">Cadastre-se</Link>
                </p>

            </form>
        </AuthLayout>
    );
}

export default Login;