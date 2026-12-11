import { useState, useEffect } from 'react';

import MainLayout from '../../components/MainLayout/MainLayout';
import StatCard from '../../components/StatCard/StatCard';
import CategoryChart from '../../components/Charts/CategoryChart';
import LowStockTable from '../../components/LowStockTable/LowStockTable';
import MovimentacaoGrafico from '../../components/Charts/MovimentacaoGrafico';

import { buscarIndicadores } from '../../services/dashboardService';

import {
    Package,
    Wallet,
    TriangleAlert,
    Tags
} from 'lucide-react';

import './Dashboard.css';

function Dashboard() {
    const [indicadores, setIndicadores] = useState(null);
    const [erro, setErro] = useState('');

    useEffect(() => {
        async function carregarDashboard() {
            try {
                const dados = await buscarIndicadores();
                setIndicadores(dados);

            } catch (error) {
                setErro(error.message);
            }
        }

        carregarDashboard();
    }, []);

    function formatarMoeda(valor) {
        return Number(valor).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    }

    return (
        <MainLayout titulo="Dashboard">

            <div className="dashboard-intro">
                <h1>Visão geral do estoque</h1>

                <p>
                    Acompanhe os indicadores e movimentações
                    de estoque da empresa.
                </p>
            </div>

            {erro ? (
                <p className="mensagem-erro">{erro}</p>

            ) : !indicadores ? (
                <p>Carregando indicadores...</p>

            ) : (
                <>
                    <div className="dashboard-stats">

                        <StatCard
                            titulo="Produtos cadastrados"
                            valor={indicadores.totalProdutos}
                            descricao="Total de produtos cadastrados"
                            icone={Package}
                            cor="blue"
                        />

                        <StatCard
                            titulo="Valor em estoque"
                            valor={formatarMoeda(indicadores.valorEstoque)}
                            descricao="Valor total pelo custo médio"
                            icone={Wallet}
                            cor="green"
                        />

                        <StatCard
                            titulo="Estoque baixo"
                            valor={indicadores.totalEstoqueBaixo}
                            descricao="Produtos abaixo do mínimo"
                            icone={TriangleAlert}
                            cor="orange"
                        />

                        <StatCard
                            titulo="Categorias"
                            valor={indicadores.totalCategorias}
                            descricao="Categorias cadastradas"
                            icone={Tags}
                            cor="purple"
                        />

                    </div>

                    <div className="dashboard-charts">

                        <MovimentacaoGrafico />

                        <CategoryChart
                            dados={indicadores.produtosPorCategoria}
                        />

                    </div>

                    <LowStockTable
                        produtos={indicadores.produtosEstoqueBaixo}
                    />
                </>
            )}

        </MainLayout>
    );
}

export default Dashboard;