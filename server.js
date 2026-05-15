const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;

    // Configuração padrão de resposta JSON
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    // 1. UTILITÁRIO DE TEXTO (POST /util/text/lowercase ou uppercase)
    if (req.method === 'POST' && path.startsWith('/util/text/')) {
        let corpo = '';
        req.on('data', chunk => { corpo += chunk.toString(); });
        req.on('end', () => {
            const data = JSON.parse(corpo);
            const acao = path.split('/').pop(); // Pega 'lowercase' ou 'uppercase'
            let resultado = data.input;

            if (acao === 'lowercase') resultado = resultado.toLowerCase();
            else if (acao === 'uppercase') resultado = resultado.toUpperCase();

            res.end(JSON.stringify({ action: acao, input: data.input, output: resultado }));
        });

    // 2. UTILITÁRIO DE NÚMERO (GET /util/number/minimum ou maximum)
    } else if (req.method === 'GET' && path.startsWith('/util/number/')) {
        const acao = path.split('/').pop();
        const numeros = parsedUrl.query.input.split(',').map(Number);
        let resultado;

        if (acao === 'minimum') resultado = Math.min(...numeros);
        else if (acao === 'maximum') resultado = Math.max(...numeros);

        res.end(JSON.stringify({ action: acao, input: numeros.map(String), output: resultado }));

    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ erro: "Rota não encontrada" }));
    }
});

server.listen(3000, () => {
    console.log('Servidor de Utilitários rodando em http://localhost:3000');
});