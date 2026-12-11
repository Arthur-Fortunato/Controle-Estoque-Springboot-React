export async function buscarIndicadores() {
    const token = sessionStorage.getItem('token');

    const response = await fetch('http://localhost:8080/dashboard', {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error('Erro ao buscar indicadores do dashboard.');
    }

    return await response.json();
}