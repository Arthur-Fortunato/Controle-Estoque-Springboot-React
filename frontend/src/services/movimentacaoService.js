const API_URL = 'http://localhost:8080/movimentacoes';

function obterHeaders() {
    return {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${sessionStorage.getItem('token')}`
    };
}

export async function listarMovimentacoes(tipo) {
    const response = await fetch(`${API_URL}/${tipo}`, {
        headers: obterHeaders()
    });

    if (!response.ok) {
        throw new Error('Erro ao listar movimentações.');
    }

    return await response.json();
}

export async function registrarMovimentacao(tipo, dados) {
    const response = await fetch(`${API_URL}/${tipo}`, {
        method: 'POST',
        headers: obterHeaders(),
        body: JSON.stringify(dados)
    });

    if (response.status === 409) {
        throw new Error('Não foi possível realizar a movimentação. Verifique o saldo disponível.');
    }

    if (!response.ok) {
        throw new Error('Erro ao registrar movimentação.');
    }

    return await response.json();
}