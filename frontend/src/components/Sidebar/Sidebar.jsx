import { NavLink, useNavigate } from 'react-router-dom';

import {
    LayoutDashboard,
    Package,
    Tags,
    ArrowDownToLine,
    ArrowUpFromLine,
    ChartColumn,
    Users,
    LogOut
} from 'lucide-react';

import './Sidebar.css';

function Sidebar() {
    const navigate = useNavigate();

    function realizarLogout() {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('usuario');

        navigate('/', { replace: true });
    }

    const itensMenu = [
        { nome: 'Dashboard', caminho: '/dashboard', icone: LayoutDashboard },
        { nome: 'Produtos', caminho: '/produtos', icone: Package },
        { nome: 'Categorias', caminho: '/categorias', icone: Tags },
        { nome: 'Entradas', caminho: '/entradas', icone: ArrowDownToLine },
        { nome: 'Saídas', caminho: '/saidas', icone: ArrowUpFromLine },
        { nome: 'Relatórios', caminho: '/relatorios', icone: ChartColumn },
        { nome: 'Usuários', caminho: '/usuarios', icone: Users }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <h1>NEWCOM</h1>
                <span>GESTÃO DE ESTOQUE</span>
            </div>

            <nav className="sidebar-menu">

                <span className="sidebar-label">MENU PRINCIPAL</span>

                {itensMenu.map((item) => (
                    <NavLink
                        key={item.caminho}
                        to={item.caminho}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <item.icone size={20} />
                        <span>{item.nome}</span>
                    </NavLink>
                ))}

            </nav>

            <div className="sidebar-footer">
                <button
                    className="sidebar-logout"
                    onClick={realizarLogout}
                >
                    <LogOut size={20} />
                    <span>Sair do sistema</span>
                </button>
            </div>

        </aside>
    );
}

export default Sidebar;