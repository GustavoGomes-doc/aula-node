import { time } from 'console';
import tabela2024 from './tabela.js';
import express from 'express';
//Express permite vocd configurar e criar um servidor web de forma simples e rápida, facilitando a construção de APIs e aplicações web.

const app = express();
//Backend atuando como servidor de requisicoes HTTP.

app.use(express.json());  //Middleware para analisar o corpo das requisições como JSON, permitindo que o servidor entenda e processe os dados enviados pelo cliente em formato JSON.

app.get('/', (req, res) => { //resquisicao, resposta => Quando o servidor receber uma requisição GET para a raiz ("/"), ele executará a função fornecida, que envia a tabela2024 como resposta.
    res.status(200).send(tabela2024);
}); 

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
//Servidor ouvindo na porta 3000, e quando estiver pronto, exibe a mensagem no console.)



//parametro de rota: /:sigla => O ":sigla" é um parâmetro de rota, que pode ser acessado dentro da função de callback usando req.params.sigla. Isso permite que o servidor responda a URLs dinâmicas, onde a parte ":sigla" pode ser substituída por qualquer valor, como "/FLA", "/SP", etc.
app.get('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase(); //toUpperCase() para garantir que a comparação seja feita de forma case-insensitive, ou seja, independentemente de a sigla estar em maiúsculas ou minúsculas.
    const time = tabela2024.find(infoTime => infoTime.sigla === siglaInformada);
    //O método find() é usado para procurar o primeiro elemento na tabela2024 que corresponda à condição especificada na função de callback. A função de callback verifica se a propriedade sigla do objeto infoTime é igual à sigla fornecida na URL. Se um time correspondente for encontrado, ele será armazenado na variável time. Caso contrário, time será undefined.
    //'name'.find -> faz ele percorrer por toda a string 'name' procurando por um caractere específico, e retorna o índice da primeira ocorrência desse caractere. Já tabela2024.find -> percorre o array tabela2024 procurando por um objeto que atenda a uma condição específica definida na função de callback, e retorna o primeiro objeto que satisfaz essa condição.
    res.status(200);

        if (time) {
            res.send(time);
        }
        else {
            res.status(404).send("Time não encontrado");
            return;
        }
});

app.put('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase();
    const timeSelecionado = tabela2024.find ((t) => t.sigla === siglaInformada); // OU siglaInformada, linha 20
    if (!timeSelecionado) {
        res.status(404).send("Time não encontrado");
    }
    const campos = Object.keys(req.body); //Object.keys() é um método que retorna um array contendo os nomes das propriedades de um objeto. No contexto do código, ele é usado para obter uma lista dos campos que foram enviados no corpo da requisição (req.body) para atualização dos dados do time selecionado.
    for(let campo of campos) {
        timeSelecionado[campo] = req.body[campo];
    }
    res.status(200).send(timeSelecionado);

});

app.post('/', (req, res) => {
    const novoTime = req.body;
    tabela2024.push(novoTime);
    res.status(201).send(novoTime);
});

app.delete('/:sigla', (req, res) => {
    const siglaInformada = req.params.sigla.toUpperCase();
    const timeSelecionado = tabela2024.find ((t) => t.sigla === siglaInformada);
    const indiceTimeSelecionado = tabela2024.findIndex ((t) => t.sigla === siglaInformada);

    const timeRemovido = tabela2024.splice(indiceTimeSelecionado, 1); //Splice faz a remocao a partir do indice determinado, (quatidade de numeros do entro array-lista que irao ser removidos apos o indice determinado contando com ele proprio)
    res.status(200).send(timeRemovido);
});
