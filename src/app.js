
const ProposicaoClassifier = require('./classifier');

let classifier = null;

async function initializeClassifier() {
    if (!classifier) {
        classifier = new ProposicaoClassifier();
        await classifier.initialize();
    }
    return classifier;
}

async function runScrapping() {
    try {
 
        const classifier = await initializeClassifier();
        
        const url = `https://dadosabertos.camara.leg.br/api/v2/proposicoes?itens=100`;
        console.log('Buscando proposições da API:', url);
        
        const response = await fetch(url);
        const data = await response.json();
        const proposicoes = data.dados;
        
        console.log(`Encontradas ${proposicoes.length} proposições. Iniciando classificação com TensorFlow...`);
        
  
        const resultados = await classifier.processarProposicoes(proposicoes);
        
    
        const proposicoesRelevantes = resultados.filter(r => r.temas.length > 0);
        
        console.log(`Classificação concluída: ${proposicoesRelevantes.length} proposições relevantes de ${resultados.length} analisadas`);
        
        return {
            total: resultados.length,
            relevantes: proposicoesRelevantes.length,
            resultados: proposicoesRelevantes
        };
        
    } catch (error) {
        console.error('Erro durante o scraping:', error);
        throw error;
    }
}

module.exports = { runScrapping };
