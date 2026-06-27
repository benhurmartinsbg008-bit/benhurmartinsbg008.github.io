const CHAVE = "carnes";

let carnes = JSON.parse(localStorage.getItem(CHAVE)) || [];

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(carnes));
}

function listar() {
    let linhas = "";

    for (let i = 0; i < carnes.length; i++) {
        const carne = carnes[i];

        linhas += `
        <tr>
            <td>${carne.id}</td>
            <td>${carne.nome}</td>
            <td>R$ ${parseFloat(carne.preco).toFixed(2)}</td>
            <td>${carne.quantidade}</td>
            <td>${carne.tipo}</td>
            <td>
                <button onclick="excluir(${carne.id})">Excluir</button>
            </td>
            <td>
                <button onclick="abrirEditar(${carne.id})" style="background-color:#a38e16;">Editar</button>
            </td>
        </tr>
        `;
    }

    document.getElementById("tabela").innerHTML = linhas;
}

function cadastrar(event) {
    event.preventDefault();

    const nome      = document.getElementById("nome").value;
    const preco      = document.getElementById("preco").value;
    const quantidade = document.getElementById("quantidade").value;
    const tipo      = document.getElementById("tipo").value;

    const novaCarne = {
        id: Date.now(),
        nome,
        preco,
        quantidade,
        tipo
    };

    carnes.push(novaCarne);
    salvar();
    window.location.href = "Carne.html";
}

function excluir(id) {
    carnes = carnes.filter(c => c.id != id);
    salvar();
    listar();
}

// ── Modal de Edição ──────────────────────────────────────────

function abrirEditar(id) {
    const c = carnes.find(c => c.id === id);
    if (!c) return;

    document.getElementById("edit-id").value = c.id;
    document.getElementById("edit-nome").value = c.nome;
    document.getElementById("edit-preco").value = c.preco;
    document.getElementById("edit-quantidade").value = c.quantidade;
    document.getElementById("edit-tipo").value = c.tipo;

    document.getElementById("modal-editar").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal-editar").style.display = "none";
}

function salvarEdicao(event) {
    event.preventDefault();

    const id = Number(document.getElementById("edit-id").value);
    const c = carnes.find(c => c.id === id);
    if (!c) return;

    c.nome       = document.getElementById("edit-nome").value;
    c.preco       = document.getElementById("edit-preco").value;
    c.quantidade = document.getElementById("edit-quantidade").value;
    c.tipo       = document.getElementById("edit-tipo").value;

    salvar();
    fecharModal();
    listar();
}

window.addEventListener("click", function(e) {
    const modal = document.getElementById("modal-editar");
    if (e.target === modal) fecharModal();
});
