const form = document.getElementById('registerForm');
const inputs = form.querySelectorAll('input');
const btn = document.getElementById('btnRegistrar');
const checkbox = document.getElementById('terms');
const divCards = document.getElementById('cardsContainer');

// Lista de usuários
let usuarios = [];

// --- Função de validação ---
function validarCampos() {
    let preenchidos = true;

    inputs.forEach(input => {
        if (input.type !== "checkbox" && !input.value.trim()) {
            preenchidos = false;
        }
    });

    const senha = document.getElementById('senha').value.trim();
    const csenha = document.getElementById('csenha').value.trim();

    const campoCsenha = document.getElementById('csenha');

    // Mostra a borda vermelha APENAS se ambos os campos estiverem preenchidos e diferentes
    if (senha && csenha && senha !== csenha) {
        campoCsenha.style.border = "2px solid red";
    } else {
        campoCsenha.style.border = "none";
    }

    // Verifica se as senhas coincidem (apenas se ambas foram digitadas)
    const senhasIguais = senha && csenha && senha === csenha;

    // Habilita o botão apenas se tudo estiver preenchido, checkbox marcado e senhas iguais
    btn.disabled = !(preenchidos && checkbox.checked && senhasIguais);
}

inputs.forEach(input => input.addEventListener('input', validarCampos));
checkbox.addEventListener('change', validarCampos);

// --- Função para criar um card ---
function criarCard(usuario) {
    const card = document.createElement('div');
    card.classList.add('cardUsuario');
    card.innerHTML = `
        <h3>${usuario.pnome} ${usuario.snome}</h3>
        <p><strong>Nome:</strong> ${usuario.pnome}</p>
        <p><strong>Sobrenome:</strong> ${usuario.snome}</p>
        <p><strong>Nome de Usuário:</strong> ${usuario.nusuario}</p>
        <p><strong>Email:</strong> ${usuario.email}</p>
        <p><strong>Senha:</strong> ${usuario.senha}</p>
        <p><strong>Confirmação de Senha:</strong> ${usuario.csenha}</p>
    `;
    divCards.appendChild(card);
}

// --- Evento de envio do formulário ---
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const novoUsuario = {
        pnome: document.getElementById('pnome').value.trim(),
        snome: document.getElementById('snome').value.trim(),
        nusuario: document.getElementById('nusuario').value.trim(),
        email: document.getElementById('email').value.trim(),
        senha: document.getElementById('senha').value.trim(),
        csenha: document.getElementById('csenha').value.trim(),
    };

    usuarios.push(novoUsuario);

    // Atualiza os cards
    divCards.innerHTML = '';
    usuarios.forEach(u => criarCard(u));

    // Limpa o formulário e desativa o botão
    form.reset();
    btn.disabled = true;
});
