
const OpenAI = require('openai');
const config = require('../config/env');

// Inicializar cliente OpenAI
const openai = new OpenAI({
    apiKey: config.openai.apiKey,
});

// Função para obter data de ontem no formato YYYY-MM-DD
function getYesterdayDate() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
}

// Função para analisar proposição com GPT
async function analyzeProposicaoWithGPT(proposicao) {
    try {
        const prompt = `Analise a seguinte proposição parlamentar e identifique os temas principais relacionados a:

1. Desenvolvimento Econômico e Social
2. Direitos Sociais e Cidadania  
3. Meio Ambiente e Desastres Naturais

Proposição:
Título: ${proposicao.titulo}
Ementa: ${proposicao.ementa}

Responda APENAS com um JSON contendo os temas identificados, no formato:
{
  "temas": ["tema1", "tema2", "tema3"],
  "relevancia": "alta|media|baixa",
  "resumo": "breve resumo da proposição"
}`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "Você é um especialista em análise de proposições parlamentares brasileiras. Analise e categorize as proposições nos temas especificados."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 500
        });

        const response = completion.choices[0].message.content;
        return JSON.parse(response);
    } catch (error) {
        console.error('Erro ao analisar proposição com GPT:', error);
        return {
            temas: [],
            relevancia: "baixa",
            resumo: "Erro na análise"
        };
    }
}

async function runScrapping(qtd_items = 10){
    const yesterday = getYesterdayDate();
    const url = `https://dadosabertos.camara.leg.br/api/v2/proposicoes?dataInicio=${yesterday}&dataFim=${yesterday}&itens=${qtd_items}`;
    console.log('Buscando proposições do dia:', yesterday);
    console.log('URL:', url);
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        const proposicoes = data.dados;
        
        console.log(`Encontradas ${proposicoes.length} proposições do último dia`);
        
        // Processar proposições com GPT
        const resultados = await Promise.all(
            proposicoes.map(async (proposicao) => {
                // const analise = await analyzeProposicaoWithGPT(proposicao);
                
                return {
                    id: proposicao.id,
                    titulo: proposicao.titulo,
                    ementa: proposicao.ementa,
                    data: proposicao.dataApresentacao,
                    // temas: analise.temas,
                    // relevancia: analise.relevancia,
                    // resumo: analise.resumo
                };
            })
        );

        console.log(`Processadas ${resultados.length} proposições`);
        return resultados;
    } catch (error) {
        console.error('Erro ao buscar proposições:', error);
        throw error;
    }
}

module.exports = { runScrapping };
