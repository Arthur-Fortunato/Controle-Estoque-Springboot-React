import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Dashboard from './pages/Dashboard/Dashboard';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import Categorias from './pages/Categorias/Categorias';
import Produtos from './pages/Produtos/Produtos';
import Movimentacoes from './pages/Movimentacoes/Movimentacoes';
import Relatorios from './pages/Relatorios/Relatorios';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />

                <Route path="/categorias"
                    element={
                        <PrivateRoute>
                            <Categorias />
                        </PrivateRoute>
                    }
                />

                <Route path="/produtos"
                    element={
                        <PrivateRoute>
                            <Produtos />
                        </PrivateRoute>
                    }
                />

                <Route path="/entradas"
                    element={
                        <PrivateRoute>
                            <Movimentacoes key="entradas" tipo="entradas" />
                        </PrivateRoute>
                    }
                />

                <Route path="/saidas"
                    element={
                        <PrivateRoute>
                            <Movimentacoes key="saidas" tipo="saidas" />
                        </PrivateRoute>
                    }
                />

                <Route path="/relatorios"
                    element={
                        <PrivateRoute>
                            <Relatorios />
                        </PrivateRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;