import ExcelJS from 'exceljs';

export async function exportarRelatorio(relatorio) {

    const workbook = new ExcelJS.Workbook();

    workbook.creator = 'NEWCOM';
    workbook.created = new Date();

    const resumo = workbook.addWorksheet('Resumo');

    resumo.columns = [
        { header: 'Indicador', key: 'indicador', width: 35 },
        { header: 'Valor', key: 'valor', width: 25 }
    ];

    resumo.addRows([
        {
            indicador: 'Total de movimentações',
            valor: relatorio.totalMovimentacoes
        },
        {
            indicador: 'Total de entradas',
            valor: relatorio.totalEntradas
        },
        {
            indicador: 'Total de saídas',
            valor: relatorio.totalSaidas
        },
        {
            indicador: 'Total em compras',
            valor: Number(relatorio.valorTotalEntradas)
        },
        {
            indicador: 'Total em vendas',
            valor: Number(relatorio.valorTotalSaidas)
        }
    ]);

    resumo.getCell('B5').numFmt = '"R$" #,##0.00';
    resumo.getCell('B6').numFmt = '"R$" #,##0.00';

    const planilha = workbook.addWorksheet('Movimentações');

    planilha.columns = [
        { header: 'Data e hora', key: 'data', width: 24 },
        { header: 'Produto', key: 'produto', width: 30 },
        { header: 'Tipo', key: 'tipo', width: 15 },
        { header: 'Quantidade', key: 'quantidade', width: 16 },
        { header: 'Valor unitário', key: 'valorUnitario', width: 20 },
        { header: 'Valor total', key: 'valorTotal', width: 20 },
        { header: 'Saldo anterior', key: 'saldoAnterior', width: 18 },
        { header: 'Saldo posterior', key: 'saldoPosterior', width: 18 },
        { header: 'Responsável', key: 'responsavel', width: 25 },
        { header: 'Observação', key: 'observacao', width: 45 }
    ];

    relatorio.movimentacoes.forEach(movimentacao => {

        const linha = planilha.addRow({

            data: new Date(
                movimentacao.dataMovimentacao
            ).toLocaleString('pt-BR'),

            produto: movimentacao.nomeProduto,

            tipo: movimentacao.tipo === 'ENTRADA'
                ? 'Entrada'
                : 'Saída',

            quantidade: Number(movimentacao.quantidade),

            valorUnitario: Number(movimentacao.valorUnitario),

            valorTotal: Number(movimentacao.valorTotal),

            saldoAnterior: Number(movimentacao.saldoAnterior),

            saldoPosterior: Number(movimentacao.saldoPosterior),

            responsavel: movimentacao.nomeUsuario,

            observacao: movimentacao.observacao || ''

        });

        linha.getCell(3).font = {
            bold: true,
            color: {
                argb: movimentacao.tipo === 'ENTRADA'
                    ? 'FF2563EB'
                    : 'FF15803D'
            }
        };

    });

    planilha.getColumn('valorUnitario').numFmt =
        '"R$" #,##0.00';

    planilha.getColumn('valorTotal').numFmt =
        '"R$" #,##0.00';

    planilha.autoFilter = 'A1:J1';

    planilha.views = [
        { state: 'frozen', ySplit: 1 }
    ];

    [resumo, planilha].forEach(aba => {

        const cabecalho = aba.getRow(1);

        cabecalho.height = 28;

        cabecalho.eachCell(celula => {

            celula.font = {
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };

            celula.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF142B45' }
            };

            celula.alignment = {
                vertical: 'middle'
            };

        });

    });

    const buffer = await workbook.xlsx.writeBuffer();

    const arquivo = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });

    const url = URL.createObjectURL(arquivo);

    const link = document.createElement('a');

    const dataAtual = new Date()
        .toLocaleDateString('pt-BR')
        .replaceAll('/', '-');

    link.href = url;
    link.download = `Relatorio_Estoque_${dataAtual}.xlsx`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}