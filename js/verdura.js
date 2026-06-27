const CHAVE = "verduras";

let verduras = JSON.parse(localStorage.getItem(CHAVE)) || [];

function salvar() {
    localStorage.setItem(CHAVE, JSON.stringify(verduras));
}

function listar() {
    let linhas = "";

    for (let i = 0; i < verduras.length; i++) {
        const verdura = verduras[i];

        linhas += `
        <tr>
            <td>${verdura.id}</td>
            <td>${verdura.nome}</td>
            <td>R$ ${parseFloat(verdura.preco).toFixed(2)}</td>
            <td>${verdura.quantidade}</td>
            <td>${verdura.variedade}</td>
            <td>
                <button onclick="excluir(${verdura.id})">Excluir</button>
            </td>
            <td>
                <button onclick="abrirEditar(${verdura.id})" style="background-color:#a38e16;">Editar</button>
            </td>
        </tr>
        `;
    }

    document.getElementById("tabela").innerHTML = linhas;
}

function cadastrar(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const preco = document.getElementById("preco").value;
    const quantidade = document.getElementById("quantidade").value;
    const variedade = document.getElementById("variedade").value;

    const novaVerdura = {
        id: Date.now(),
        nome,
        preco,
        quantidade,
        variedade
    };

    verduras.push(novaVerdura);
    salvar();
    window.location.href = "Verdura.html";
}

function excluir(id) {
    verduras = verduras.filter(v => v.id != id);
    salvar();
    listar();
}

// ── Modal de Edição ──────────────────────────────────────────

function abrirEditar(id) {
    const v = verduras.find(v => v.id === id);
    if (!v) return;

    document.getElementById("edit-id").value = v.id;
    document.getElementById("edit-nome").value = v.nome;
    document.getElementById("edit-preco").value = v.preco;
    document.getElementById("edit-quantidade").value = v.quantidade;
    document.getElementById("edit-variedade").value = v.variedade;

    document.getElementById("modal-editar").style.display = "flex";
}

function fecharModal() {
    document.getElementById("modal-editar").style.display = "none";
}

function salvarEdicao(event) {
    event.preventDefault();

    const id = Number(document.getElementById("edit-id").value);
    const v = verduras.find(v => v.id === id);
    if (!v) return;

    v.nome       = document.getElementById("edit-nome").value;
    v.preco       = document.getElementById("edit-preco").value;
    v.quantidade = document.getElementById("edit-quantidade").value;
    v.variedade  = document.getElementById("edit-variedade").value;

    salvar();
    fecharModal();
    listar();
}

// Fechar modal clicando no fundo escuro
window.addEventListener("click", function(e) {
    const modal = document.getElementById("modal-editar");
    if (e.target === modal) fecharModal();
});
