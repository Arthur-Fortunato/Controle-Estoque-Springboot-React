import { useState } from 'react';
import AuthLayout from '../../components/AuthLayout/AuthLayout';
import { Link, useNavigate } from 'react-router-dom';
import { cadastrarUsuario } from '../../services/authService';

function Register() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [erro, setErro] = useState('');

    const navigate = useNavigate();

    async function realizarCadastro(event) {
        event.preventDefault();
        setErro('');

        if (nome.trim() === '') {
            setErro('Informe seu nome completo.');
            return;
        }

        if (senha.length < 8) {
            setErro('A senha deve possuir pelo menos 8 caracteres.');
            return;
        }

        if (senha !== confirmarSenha) {
            setErro('As senhas não coincidem.');
            return;
        }

        try {
            await cadastrarUsuario(nome, email, senha);
            navigate('/');
        } catch (error) {
            setErro(error.message);
        }
    }

    return (
        <AuthLayout>
            <form className="login-form" onSubmit={realizarCadastro}>

                <h2>Crie sua conta</h2>
                <p>Preencha os dados para se cadastrar.</p>

                <label htmlFor="nome">Nome completo</label>
                <input
                    id="nome"
                    type="text"
                    placeholder="Digite seu nome"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    required
                />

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

                <label htmlFor="confirmarSenha">
                    Confirme sua senha
                </label>
                <input
                    id="confirmarSenha"
                    type="password"
                    placeholder="Confirme sua senha"
                    value={confirmarSenha}
                    onChange={(event) => setConfirmarSenha(event.target.value)}
                    required
                />

                {erro && (
                    <div className="mensagem-erro" role="alert">
                        {erro}
                    </div>
                )}

                <button type="submit">Cadastrar</button>

                <p className="register-link">
                    Já possui uma conta?{' '}
                    <Link to="/">Entrar</Link>
                </p>

            </form>
        </AuthLayout>
    );
}

export default Register;