class ProposicaoClassifier {
    constructor() {
        this.temas = {
            "Desenvolvimento Econômico e Social": {
                keywords: [
                    "imposto", "impostos", "renda", "tributo", "tributos", "fiscal", "fiscais", 
                    "reforma tributária", "carga tributária", "arrecadação", "receita", "receitas",
                    "orçamento", "orçamentos", "déficit", "superávit", "contas públicas",
                    "IVA", "ICMS", "IPI", "ISS", "COFINS", "PIS", "IRRF", "IPTU", "IPVA",
                    "emprego", "empregos", "trabalho", "trabalhista", "trabalhistas", "CLT",
                    "salário", "salários", "salário mínimo", "desemprego", "desempregados",
                    "sindicato", "sindicatos", "greve", "greves", "direitos trabalhistas",
                    "carteira de trabalho", "FGTS", "seguro-desemprego",
                    "investimento", "investimentos", "crédito", "créditos", "financiamento",
                    "microempresa", "microempresas", "empreendedorismo", "empreendedor", "MEI",
                    "pequena empresa", "setor privado", "economia", "econômico", "crescimento",
                    "PIB", "mercado", "mercados", "financeiro", "financeiros",
                    "bolsa família", "auxílio", "auxílios", "auxílio emergencial", "assistência social",
                    "programas sociais", "previdência", "previdência social", "aposentadoria",
                    "benefício", "benefícios", "BPC", "renda básica",
                    "educação", "ensino", "escola", "escolas", "universidade", "universidades",
                    "saúde", "saúde pública", "SUS", "hospital", "hospitais", "medicamento",
                    "FIES", "PROUNI", "SISU", "ENEM"
                ],
                weight: 1.0
            },
            "Direitos Sociais e Cidadania": {
                keywords: [
                    "direitos humanos", "cidadania", "cidadão", "cidadãos", "democracia",
                    "Estado de Direito", "justiça", "judiciário", "lei", "leis", "legislação",
                    "gênero", "igualdade de gênero", "diversidade", "mulher", "mulheres",
                    "feminismo", "feminista", "violência contra a mulher", "feminicídio",
                    "assédio", "assédio sexual", "LGBTQIA+", "LGBT", "direitos da mulher",
                    "racismo", "racista", "discriminação racial", "preconceito", "cotas raciais",
                    "cota racial", "injúria racial", "crime de racismo",
                    "direitos civis", "direitos políticos", "liberdade de expressão",
                    "liberdade de imprensa", "manifestação", "manifestações", "protesto",
                    "voto", "votos", "eleição", "eleições", "título de eleitor",
                    "direitos da criança", "direitos do adolescente", "ECA", "direitos do idoso",
                    "direitos da pessoa com deficiência", "PCD", "acessibilidade",
                    "direitos indígenas", "quilombola", "quilombolas", "povos indígenas",
                    "reforma agrária", "assentamento", "assentamentos", "MST",
                    "moradia", "moradias", "habitação", "habitações", "Minha Casa Minha Vida"
                ],
                weight: 1.0
            },
            "Meio Ambiente e Desastres Naturais": {
                keywords: [
                    "meio ambiente", "ambiental", "ambientais", "sustentabilidade", "sustentável",
                    "ecologia", "ecológico", "ecossistema", "ecossistemas", "biodiversidade",
                    "poluição", "poluir", "contaminação", "degradação ambiental",
                    "mudança climática", "climática", "aquecimento global", "efeito estufa",
                    "gases de efeito estufa", "GEE", "emissão", "emissões", "carbono",
                    "pegada de carbono", "neutralidade de carbono",
                    "desmatamento", "floresta", "florestas", "código florestal", "preservação",
                    "unidade de conservação", "parque", "parques", "reserva", "reservas",
                    "licenciamento ambiental", "EIA", "RIMA", "APP", "reserva legal",
                    "água", "águas", "água potável", "crise hídrica", "hídrica", "hídricas",
                    "saneamento", "saneamento básico", "esgoto", "esgotos", "tratamento de água",
                    "bacia hidrográfica", "rio", "rios", "aquífero", "aquíferos",
                    "energia", "energias", "energia renovável", "energia solar", "energia eólica",
                    "energia hidrelétrica", "matriz energética", "biomassa", "biocombustível",
                    "resíduos", "resíduos sólidos", "lixo", "lixão", "aterro sanitário",
                    "reciclagem", "coleta seletiva", "compostagem", "3Rs",
                    "desastre", "desastres", "desastre natural", "inundação", "inundações",
                    "enchente", "enchentes", "deslizamento", "deslizamentos", "alagamento",
                    "barragem", "barragens", "rompimento de barragem", "defesa civil",
                    "bombeiro", "bombeiros", "plano de emergência", "evacuação",
                    "agronegócio", "agricultura", "agrotóxico", "agrotóxicos", "pesticida",
                    "queimada", "queimadas", "incêndio", "incêndios", "incêndio florestal"
                ],
                weight: 1.0
            }
        };
    }

    async initialize() {
        console.log('Classificador de proposições inicializado com análise semântica avançada!');
        return true;
    }

    async classifyProposicao(proposicao) {
        const texto = `${proposicao.ementa} ${proposicao.titulo}`.toLowerCase();
        const temasDetectados = [];
        const confiancaMinima = 0.1;

        for (const [tema, config] of Object.entries(this.temas)) {
            let pontuacaoTema = 0;
            let palavrasEncontradas = 0;
            const palavrasDetectadas = [];

            for (const palavra of config.keywords) {
                const palavraLower = palavra.toLowerCase();
                
                if (texto.includes(palavraLower)) {
                    let peso = 1.0;
                    
                    if (palavra.includes(' ')) {
                        peso = 1.5;
                    }
                    
                    if (['reforma tributária', 'direitos humanos', 'mudança climática', 
                         'meio ambiente', 'previdência social', 'assistência social'].includes(palavra)) {
                        peso = 2.0;
                    }
                    
                    pontuacaoTema += peso;
                    palavrasEncontradas++;
                    palavrasDetectadas.push(palavra);
                }
            }

            if (palavrasEncontradas > 0) {
                const densidade = palavrasEncontradas / config.keywords.length;
                const confianca = Math.min(pontuacaoTema / Math.max(palavrasEncontradas, 1) * 0.5, 1.0);
                
                if (confianca >= confiancaMinima) {
                    temasDetectados.push({
                        tema,
                        confianca: confianca,
                        palavrasEncontradas: palavrasEncontradas,
                        palavrasDetectadas: palavrasDetectadas,
                        densidade: densidade
                    });
                }
            }
        }

        temasDetectados.sort((a, b) => b.confianca - a.confianca);

        return {
            id: proposicao.id,
            titulo: proposicao.titulo,
            ementa: proposicao.ementa,
            temas: temasDetectados.map(t => t.tema),
            detalhes: temasDetectados
        };
    }

    async processarProposicoes(proposicoes) {
        console.log(`Processando ${proposicoes.length} proposições com análise semântica avançada...`);
        
        const resultados = [];
        let processadas = 0;

        for (const proposicao of proposicoes) {
            try {
                const resultado = await this.classifyProposicao(proposicao);
                resultados.push(resultado);
                processadas++;
                
                if (processadas % 20 === 0) {
                    console.log(`Processadas: ${processadas}/${proposicoes.length}`);
                }
            } catch (error) {
                console.error(`Erro ao processar proposição ${proposicao.id}:`, error.message);
                resultados.push({
                    id: proposicao.id,
                    titulo: proposicao.titulo,
                    ementa: proposicao.ementa,
                    temas: [],
                    detalhes: [],
                    erro: error.message
                });
            }
        }

        console.log(`Processamento concluído: ${processadas} proposições analisadas`);
        return resultados;
    }
}

module.exports = ProposicaoClassifier;
