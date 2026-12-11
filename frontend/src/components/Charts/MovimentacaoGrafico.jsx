import { useState, useEffect } from 'react';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

import { listarMovimentacoes } from '../../services/movimentacaoService';

import './Charts.css';

function MovimentacaoGrafico() {

    const [dados, setDados] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    useEffect(() => {
        carregarMovimentacoes();
    }, []);

    function formatarChaveData(data) {

        const ano = data.getFullYear();

        const mes = String(data.getMonth() + 1)
            .padStart(2, '0');

        const dia = String(data.getDate())
            .padStart(2, '0');

        return `${ano}-${mes}-${dia}`;
    }

    async function carregarMovimentacoes() {

        try {

            setCarregando(true);
            setErro('');

            const [entradas, saidas] = await Promise.all([
                listarMovimentacoes('entradas'),
                listarMovimentacoes('saidas')
            ]);

            const ultimosDias = [];

            for (let i = 6; i >= 0; i--) {

                const data = new Date();

                data.setDate(data.getDate() - i);

                ultimosDias.push({
                    dataCompleta: formatarChaveData(data),

                    dia: data.toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit'
                    }),

                    entradas: 0,
                    saidas: 0
                });
            }

            entradas.forEach(movimentacao => {

                const data = movimentacao.dataMovimentacao
                    .substring(0, 10);

                const dia = ultimosDias.find(
                    item => item.dataCompleta === data
                );

                if (dia) {
                    dia.entradas++;
                }
            });

            saidas.forEach(movimentacao => {

                const data = movimentacao.dataMovimentacao
                    .substring(0, 10);

                const dia = ultimosDias.find(
                    item => item.dataCompleta === data
                );

                if (dia) {
                    dia.saidas++;
                }
            });

            setDados(ultimosDias);

        } catch (error) {

            setErro(error.message);

        } finally {

            setCarregando(false);
        }
    }

    if (carregando) {
        return <p>Carregando movimentações...</p>;
    }

    if (erro) {
        return <p className="mensagem-erro">{erro}</p>;
    }

    return (
        <div className="chart-card">

            <div className="chart-header">
                <h3>Movimentações de estoque</h3>
                <p>Quantidade de operações nos últimos 7 dias</p>
            </div>

        <ResponsiveContainer width="100%" height={320}>

            <BarChart
                data={dados}
                margin={{
                    top: 15,
                    right: 10,
                    left: -20,
                    bottom: 5
                }}
            >

                <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                />

                <XAxis
                    dataKey="dia"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                />

                <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                />

                <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                />

                <Legend />

                <Bar
                    dataKey="entradas"
                    name="Entradas"
                    fill="#2563eb"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={32}
                />

                <Bar
                    dataKey="saidas"
                    name="Saídas"
                    fill="#15803d"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={32}
                />

            </BarChart>

        </ResponsiveContainer>
        </div>
    );
}

export default MovimentacaoGrafico;