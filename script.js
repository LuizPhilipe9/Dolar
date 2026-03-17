// Função assíncrona que converte Real para Dólar
async function converter() {

    // Pega o valor digitado no input (em reais)
    const reais = document.getElementById("valorReais").value;

    // Seleciona o elemento onde o resultado será exibido
    const campoDescricao = document.getElementById("resultado");

    // Chave da API (necessária para acessar o serviço)
    // queridos alunos: sua chave vai aqui 
    const chave = "64e244a7f035269f9eca91df";

    // URL da API com base na moeda BRL (Real)
    const url = `https://v6.exchangerate-api.com/v6/${chave}/latest/BRL`;

    try {
        // Faz a requisição à API
        const resposta = await fetch(url);

        // Converte a resposta da API para JSON
        const dados = await resposta.json();

        // Verifica se a API respondeu com sucesso
        if (dados.result === "success") {

            // Pega a cotação do dólar (USD)
            const cotacao = dados.conversion_rates.USD;

            // Converte o valor de reais para dólar
            const total = reais * cotacao;

            // Mostra o valor convertido com 2 casas decimais
            campoDescricao.innerHTML = "Em Dólar: $ " + total.toFixed(2);

        } else {
            // Executa se a API retornar erro (ex: chave inválida)
            campoDescricao.innerHTML = "Erro: Chave inválida!";
        }

    } catch (erro) {
        // Executa se houver erro de conexão (ex: sem internet)
        campoDescricao.innerHTML = "Erro: Sem conexão com a internet!";
    }
}
