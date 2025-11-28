


const produtosDB = [
    { id: 1, nome: "Mouse Gamer RGB", descricao: "DPI ajustável até 16000 e iluminação Chroma.", preco: "R$ 150,00" },
    { id: 2, nome: "Teclado Mecânico", descricao: "Switches Blue, anti-ghosting e layout ABNT2.", preco: "R$ 320,00" },
    { id: 3, nome: "Monitor 24 IPS", descricao: "Full HD, 75Hz, bordas ultrafinas.", preco: "R$ 890,00" }
];


function exibirSaudacao() {
    const msgElement = document.getElementById('msg-saudacao');
  
    if (msgElement) {
        const hora = new Date().getHours();
        let texto = "Bem-vindo à TechZone!";
        
        if (hora < 12) texto = "Bom dia! Confira nossas ofertas matinais.";
        else if (hora < 18) texto = "Boa tarde! Tecnologia para o seu dia.";
        else texto = "Boa noite! Hora de atualizar seu setup.";

        msgElement.textContent = texto;
    }
}


const getProdutoPorId = (id) => {
   
    return produtosDB.find(produto => produto.id === parseInt(id));
};


function configurarBotoesDetalhes() {
    const botoes = document.querySelectorAll('.btn-detalhes');
    const areaDetalhes = document.getElementById('area-detalhes');
    const titulo = document.getElementById('detalhe-titulo');
    const desc = document.getElementById('detalhe-desc');
    const preco = document.getElementById('detalhe-preco');
    const btnFechar = document.getElementById('fechar-detalhes');

    if (!botoes.length) return; 

    botoes.forEach(botao => {
        botao.addEventListener('click', (event) => {
            const id = event.target.getAttribute('data-id');
            const produto = getProdutoPorId(id);

            if (produto) {
                // Notação Ponto e Desestruturação (Requisito)
                const { nome, descricao, preco: valor } = produto;

                titulo.textContent = nome;
                desc.textContent = descricao;
                preco.textContent = valor;

                // Mostra a área (remove classe d-none do Bootstrap)
                areaDetalhes.classList.remove('d-none');
                
                // Leva a tela até o detalhe
                areaDetalhes.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if(btnFechar) {
        btnFechar.addEventListener('click', () => {
            areaDetalhes.classList.add('d-none');
        });
    }
}


function configurarFormulario() {
    const form = document.getElementById('formContato');
    const divMensagem = document.getElementById('mensagemRetorno');

    if (!form) return;

    form.addEventListener('submit', (event) => {
      
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const interesse = document.getElementById('interesse').value;

     
        divMensagem.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <strong>Obrigado, ${nome}!</strong><br>
                Recebemos seu interesse em <em>${interesse}</em>. Entraremos em contato em breve.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;

        
        form.reset();
    });
}


document.addEventListener('DOMContentLoaded', () => {
    exibirSaudacao();
    configurarBotoesDetalhes();
    configurarFormulario();
});