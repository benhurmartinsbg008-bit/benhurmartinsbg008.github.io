const CHAVE = "outros";

let outros = JSON.parse(localStorage.getItem(CHAVE)) || [];

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(outros));
}

function listar() {
    let linhas = "";

    for (let i = 0; i < outros.length; i++) {
        const outro = outros[i];

        linhas += `
        <tr>
            <td>${outro.id}</td>
            <td>${outro.nome}</td>
            <td>R$ ${parseFloat(outro.preco).toFixed(2)}</td>
            <td>${outro.quantidade}</td>
            <td>${outro.categoria}</td>
            <td>
                <button onclick="excluir(${outro.id})">Excluir</button>
            </td>
            <td>
                <button onclick="abrirEditar(${outro.id})" style="background-color:#a38e16;">Editar</button>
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
    const categoria = document.getElementById("categoria").value;

    const novoOutro = {
        id: Date.now(),
        nome,
        preco,
        quantidade,
        categoria
    };

    outros.push(novoOutro);
    salvar();
    window.location.href = "Outros.html";
}

function excluir(id) {
    outros = outros.filter(o => o.id != id);
    salvar();
    listar();
}

// ── Modal de Edição ──────────────────────────────────────────

function abrirEditar(id) {
    const o = outros.find(o => o.id === id);
    if (!o) return;

    document.getElementById("edit-id").value = o.id;
    document.getElementById("edit-nome").value = o.nome;
    document.getElementById("edit-preco").value = o.preco;
    document.getElementById("edit-quantidade").value = o.quantidade;
    document.getElementById("edit-categoria").value = o.categoria;

    document.getElementById("modal-editar").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal-editar").style.display = "none";
}

function salvarEdicao(event) {
    event.preventDefault();

    const id = Number(document.getElementById("edit-id").value);
    const o = outros.find(o => o.id === id);
    if (!o) return;

    o.nome       = document.getElementById("edit-nome").value;
    o.preco       = document.getElementById("edit-preco").value;
    o.quantidade = document.getElementById("edit-quantidade").value;
    o.categoria  = document.getElementById("edit-categoria").value;

    salvar();
    fecharModal();
    listar();
}

window.addEventListener("click", function(e) {
    const modal = document.getElementById("modal-editar");
    if (e.target === modal) fecharModal();
});
