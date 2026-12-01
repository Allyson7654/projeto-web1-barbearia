const botao = document.querySelector("#menu-toggle");
const menu = document.querySelector("#menu-nav");

botao.addEventListener("click", function() {
    menu.classList.toggle("hidden");
});

const diferenciais = [
    {icone: "content_cut", titulo: "Cortes Profissionais", descricao: "Nossos barbeiros são altamente qualificados e oferecem cortes de cabelo modernos e clássicos."},
    {icone: "face", titulo: "Barba Impecável", descricao: "Especialistas em cuidados com a barba, garantindo um visual limpo e bem definido."},
    {icone: "workspace_premium", titulo: "Clube Blackwood VIP", descricao: "3 Cortes no mês, prioridade no agendamento e bebidas cortesia todo mês."}
];

    const containerDiferenciais = document.querySelector("#diferenciais");
    for (const diferencial of diferenciais) {
        const card = document.createElement("div");
        card.classList.add("bg-stone-900", "text-white", "p-6", "rounded-lg", "shadow-md", "transition-transform", "duration-300", "hover:scale-105");
        card.innerHTML = `
            <span class="material-icons text-4xl mb-4">${diferencial.icone}</span>
            <h3 class="text-xl font-semibold mb-2">${diferencial.titulo}</h3>
            <p>${diferencial.descricao}</p>
        `;
        containerDiferenciais.append(card);
    }
