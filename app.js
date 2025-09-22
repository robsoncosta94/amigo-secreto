//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo() {
    let amigoInput = document.getElementById('amigo');
    let nomeAmigo = amigoInput.value.trim();
    let listaAmigos = document.getElementById('listaAmigos');

    // Regra 1: Valida se o campo de nome está vazio
    if (nomeAmigo === '') {
        alert('Por favor, digite o nome de um amigo.');
        return;
    }

    // Regra 2: Valida se o nome já foi adicionado para evitar repetições
    if (amigos.includes(nomeAmigo)) {
        alert('Este nome já foi adicionado. Por favor, adicione um nome diferente.');
        amigoInput.value = '';
        return;
    }

    amigos.push(nomeAmigo);

    // Exibe o nome na lista
    listaAmigos.innerHTML = '';
    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement('li');
        li.textContent = amigos[i];
        listaAmigos.appendChild(li);
    }

    // Limpa o campo de texto
    amigoInput.value = '';
}

function sortearAmigo() {
    let resultadoDiv = document.getElementById('resultado');

    // Regra 3: Valida se há amigos suficientes para o sorteio
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para fazer o sorteio!');
        return;
    }

    // Regra 4: Embaralha o array para garantir que ninguém sorteie a si mesmo
    embaralhar(amigos);

    resultadoDiv.innerHTML = '';

    // Cria os pares
    for (let i = 0; i < amigos.length; i++) {
        let remetente = amigos[i];
        // Regra 5: O último amigo sorteia o primeiro para fechar o ciclo
        let destinatario = amigos[i + 1] === undefined ? amigos[0] : amigos[i + 1];

        let p = document.createElement('p');
        p.textContent = `${remetente} --> ${destinatario}`;
        resultadoDiv.appendChild(p);
    }
}

// Algoritmo para embaralhar um array (Fisher-Yates)
function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
}

// Função para reiniciar o jogo
function reiniciar() {
    amigos = [];
    document.getElementById('amigo').value = '';
    document.getElementById('listaAmigos').innerHTML = '';
    document.getElementById('resultado').innerHTML = '';
}

