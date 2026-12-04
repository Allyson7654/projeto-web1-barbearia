
/* MENU HAMBURGER */

const botao = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

botao.addEventListener('click', function() {
    menu.classList.toggle('hidden');
});


/* SERVIÇOS */

const lista = document.getElementById('lista-servicos');

const servicos = [
    {
        nome: "Corte de Cabelo",
        descricao: "Cortes clássicos e modernos para valorizar seu estilo.",
        preco: "R$ 45",
        imagem: "corte.png"
    },
    {
        nome: "Aparar a Barba",
        descricao: "Barba alinhada e bem cuidada.",
        preco: "R$ 20",
        imagem: "barbas.png"
    },
    {
        nome: "Barbear com Toalha Quente",
        descricao: "Uma experiência relaxante e cuidadosa.",
        preco: "R$ 25",
        imagem: "toalha.png"
    },
    {
        nome: "Cabelo & Barba",
        descricao: "Corte e barba para renovar seu visual.",
        preco: "R$ 60",
        imagem: "corteebarba.png"
    }
];

for (const servico of servicos) {

    // Cria o card
    const card = document.createElement('div');

    card.classList.add(
        'card',
        'w-full',
        'max-w-[300px]',
        'lg:max-w-[250px]',
        'overflow-hidden',
        'bg-[rgb(8,8,8)]',
        'rounded-[16px]',
        'text-center',
        'h-[500px]'
    );

    // Cria a imagem
    const imagem = document.createElement('img');

    imagem.src = "../assets/" + servico.imagem;
    imagem.alt = servico.nome;

    imagem.classList.add(
        'w-full',
        'h-[300px]',
        'object-cover',
        'block',
        'rounded-lg'
    );

    // Cria o título
    const titulo = document.createElement('h3');

    titulo.textContent = servico.nome;

    titulo.classList.add(
        'text-xl',
        'font-bold',
        'mt-4'
    );

    // Cria a descrição
    const descricao = document.createElement('p');

    descricao.textContent = servico.descricao;

    descricao.classList.add(
        'p-3'
    );

    // Cria o preço
    const preco = document.createElement('p');

    preco.classList.add(
        'preco',
        'mt-3'
    );

    const textoPreco = document.createElement('span');
    textoPreco.textContent = "A partir de ";

    const valorPreco = document.createElement('small');
    valorPreco.textContent = servico.preco;

    preco.append(textoPreco, valorPreco);

    // Coloca os elementos dentro do card
    card.append(imagem, titulo, descricao, preco);

    // Coloca o card na lista da página
    lista.append(card);
}


/* FORMULÁRIO */

const formulario = document.getElementById('contato-form');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');
const contador = document.getElementById('contador');
const resultado = document.getElementById('resultado-form');

// Contador de caracteres
campoMensagem.addEventListener('input', function() {
    contador.textContent = campoMensagem.value.length + "/250 caracteres";
});

// Validação ao enviar
formulario.addEventListener('submit', function(event) {

    event.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();

    resultado.textContent = "";
    resultado.classList.remove('text-red-500', 'text-green-500');

    // Validação 1: nome com pelo menos 3 caracteres
    if (nome.length < 3) {
        resultado.textContent = "Digite seu nome completo ou pelo menos 3 caracteres.";
        resultado.classList.add('text-red-500');
        return;
    }

    // Validação 2: formato de email
    if (!email.includes('@') || !email.includes('.')) {
        resultado.textContent = "Digite um email válido.";
        resultado.classList.add('text-red-500');
        return;
    }

    // Validação 3: mensagem com pelo menos 10 caracteres
    if (mensagem.length < 10) {
        resultado.textContent = "A mensagem precisa ter pelo menos 10 caracteres.";
        resultado.classList.add('text-red-500');
        return;
    }

    resultado.textContent = "Formulário validado com sucesso!";
    resultado.classList.add('text-green-500');

    formulario.reset();
    contador.textContent = "0/250 caracteres";
});
