const API_URL = 'http://localhost:8080/relatorios';

function obterHeaders() {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.getItem('token')}`
    };
}

export async function gerarRelatorio(filtros = {}) {
    const parametros = new URLSearchParams();

    Object.entries(filtros).forEach(([chave, valor]) => {
        if (valor !== '' && valor !== null && valor !== undefined) {
            parametros.append(chave, valor);
        }

    });

    const response = await fetch(
        `${API_URL}/movimentacoes?${parametros.toString()}`,
        {
            headers: obterHeaders()
        }
    );

    if (response.status === 400) {
        throw new Error('Verifique os filtros informados.');
    }

    if (!response.ok) {
        throw new Error('Erro ao gerar relatório.');
    }

    return await response.json();
}