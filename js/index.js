const botao = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu-nav");

botao.addEventListener("click", function() {
    menu.classList.toggle("hidden");
});

const diferenciais = [
    {icone: "content_cut", titulo: "Cortes Profissionais", descricao: "Nossos barbeiros são altamente qualificados e oferecem cortes de cabelo modernos e clássicos."},
    {icone: "face_retouching_natural", titulo: "Barba Impecável", descricao: "Especialistas em cuidados com a barba, garantindo um visual limpo e bem definido."},
    {icone: "workspace_premium", titulo: "Clube Blackwood VIP", descricao: "3 Cortes no mês, prioridade no agendamento e bebidas cortesia todo mês."}
];

    const containerDiferenciais = document.querySelector("#diferenciais");
    for (const diferencial of diferenciais) {
        const card = document.createElement("div");
        card.classList.add("bg-stone-900", "text-white", "p-6", "rounded-lg", "shadow-md", "transition-transform", "duration-300", "hover:scale-105");
        card.innerHTML = `
            <span class="material-icons text-amber-500 text-4xl mb-4">${diferencial.icone}</span>
            <h3 class="text-xl font-semibold mb-2">${diferencial.titulo}</h3>
            <p>${diferencial.descricao}</p>
        `;
        containerDiferenciais.append(card);
}

const formulario = document.querySelector("#form-vip")
const email = document.querySelector("#email-vip")
const senha = document.querySelector("#senha-vip")
const listaErros = document.querySelector("#erros-vip")
const sucesso = document.querySelector("#sucesso-vip")

formulario.addEventListener('submit', function (evento) { 
    evento.preventDefault()
    const erros = [];
        if (!email.value.includes('@'))
            erros.push('Digite um e-mail válido com @.');
        if(senha.value.length < 6 )
            erros.push('A senha precisa ter pelo menos 6 caracteres.');
        listaErros.innerHTML = ' ';
        sucesso.textContent = ' ';

        if (erros.length > 0) {
            for (const erro of erros) {
               const li = document.createElement("li");
                li.textContent = erro;
                listaErros.append(li)};
        }  else {
            sucesso.textContent = "Bem-vindo ao Clube Blackwood vip!";
            formulario.reset( );
        }
});

const btnTema = document.querySelector("#btn-tema");
const corpo = document.querySelector("body");

btnTema.addEventListener("click", function () {
    corpo.classList.toggle("modo-claro");

    const caixas = document.querySelectorAll("header, footer, #card-essencia, #diferenciais > div, #form-vip");
    for (const caixa of caixas) {
    if (corpo.classList.contains("modo-claro")) {
        caixa.classList.remove("bg-stone-900", "bg-stone-900/90", "bg-stone-900/80", "bg-black/70", "hover:bg-black/90");
        caixa.classList.add("bg-white", "hover:bg-stone-200");
    } else {
        caixa.classList.remove("bg-white", "hover:bg-stone-200");
        caixa.classList.add("bg-stone-900", "hover:bg-black/90");
    }
}

    const textos = document.querySelectorAll("header a, header h1, header span, footer p, main section:nth-of-type(2) h1, main section:nth-of-type(2) p, #diferenciais h3, #diferenciais p, #diferenciais span");
    for (const texto of textos) {
        if (!texto.classList.contains("text-amber-500")) {
            if (corpo.classList.contains("modo-claro")) {
                texto.classList.remove("text-white", "text-stone-300");
                texto.classList.add("text-stone-900");
            } else {
                texto.classList.remove("text-stone-900");
                texto.classList.add("text-white");
            }
        }
    }

    const inputs = document.querySelectorAll("#form-vip input");
    for (const campo of inputs) {
        if (corpo.classList.contains("modo-claro")) {
            campo.classList.remove("bg-stone-800", "text-white");
            campo.classList.add("bg-stone-100", "text-stone-900");
        } else {
            campo.classList.remove("bg-stone-100", "text-stone-900");
            campo.classList.add("bg-stone-800", "text-white");
        }
    }

    if (corpo.classList.contains("modo-claro")) {
        btnTema.textContent = "Modo Escuro";
    } else {
        btnTema.textContent = "Modo Claro";
    }
});