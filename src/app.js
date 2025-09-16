
function runScrapping(){
    const temasMonitorados = require('../config/themes_target.json');
    

    const url = `https://dadosabertos.camara.leg.br/api/v2/proposicoes?itens=100`;
    console.log(url);
    
    return fetch(url)
    .then(res => res.json())
    .then(data => {
        const proposicoes = data.dados;
        const resultados = proposicoes.map(proposicao => {
        const texto = `${proposicao.ementa} ${proposicao.titulo}`.toLowerCase();

        const temasDetectados = Object.entries(temasMonitorados)
            .filter(([tema, palavras]) =>
                palavras.some(palavra => texto.includes(palavra.toLowerCase()))
            )
            .map(([tema]) => tema);

            return {
                id: proposicao.id,
                titulo: proposicao.titulo,
                ementa: proposicao.ementa,
                temas: temasDetectados
            };
        });

        console.log(resultados.length);
        return resultados;
    });
}

module.exports = { runScrapping };
