import './StatCard.css';

function StatCard({ titulo, valor, descricao, icone: Icone, cor }) {
    return (
        <div className="stat-card">

            <div className="stat-card-header">

                <span className="stat-card-title">
                    {titulo}
                </span>

                <div className={`stat-card-icon ${cor}`}>
                    <Icone size={24} />
                </div>

            </div>

            <strong className="stat-card-value">
                {valor}
            </strong>

            <span className="stat-card-description">
                {descricao}
            </span>

        </div>
    );
}

export default StatCard;