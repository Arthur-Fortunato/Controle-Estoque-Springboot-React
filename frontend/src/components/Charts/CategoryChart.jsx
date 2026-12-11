import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

import './Charts.css';

function CategoryChart({ dados }) {

    const cores = [
        '#294b6d',
        '#5685b1',
        '#93b4d4',
        '#cbd5e1'
    ];

    return (
        <div className="chart-card">

            <div className="chart-header">
                <h3>Produtos por categoria</h3>
                <p>Distribuição dos produtos cadastrados</p>
            </div>

            {dados.length === 0 ? (
                    <div className="chart-empty">
                        Nenhum produto cadastrado.
                    </div>

                ) : (
            <ResponsiveContainer width="100%" height={320}>

                <PieChart>

                    <Pie
                        data={dados}
                        dataKey="quantidade"
                        nameKey="nome"
                        cx="50%"
                        cy="45%"
                        innerRadius={75}
                        outerRadius={110}
                        paddingAngle={4}
                        stroke="none"
                    >

                        {dados.map((item, index) => (
                            <Cell key={item.nome} fill={cores[index % cores.length]} />
                        ))}

                    </Pie>

                    <Tooltip />

                    <Legend />

                </PieChart>

            </ResponsiveContainer>
            )}

        </div>
    );
}

export default CategoryChart;