document.addEventListener("DOMContentLoaded", () => {

    const dicasPorCategoria = {
        "Perfumes": "Dica VIVARIUM: aplique nos pontos de pulsação (pescoço e pulsos) sem esfregar para preservar as notas da fragrância.",
        "Maquiagens": "Dica VIVARIUM: prepare sempre a pele com hidratação antes da base para um acabamento mais uniforme e duradouro.",
        "Cuidados com a Pele": "Dica VIVARIUM: nunca abra mão do protetor solar durante o dia, mesmo em dias nublados ou dentro de casa.",
        "Cabelos": "Dica VIVARIUM: retire o excesso de água com uma toalha macia antes de aplicar máscaras de tratamento."
    };

    const cards = document.querySelectorAll(".card-produto");

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            const titulo = card.querySelector("h3")?.textContent.trim();
            const dicaTexto = dicasPorCategoria[titulo];
            if (!dicaTexto) return;

            let caixaDica = card.querySelector(".dica-js");
            if (!caixaDica) {
                caixaDica = document.createElement("p");
                caixaDica.className = "dica-js";
                caixaDica.style.marginTop = "12px";
                caixaDica.style.padding = "10px 14px";
                caixaDica.style.backgroundColor = "rgba(0, 0, 0, 0.45)";
                caixaDica.style.borderLeft = "3px solid #DAA520";
                caixaDica.style.borderRadius = "6px";
                caixaDica.style.fontSize = "0.95rem";
                caixaDica.textContent = dicaTexto;
                card.appendChild(caixaDica);
            } else {
                caixaDica.remove();
            }
        });
    });

 
    const linksMenu = document.querySelectorAll(".menu a[href^='#']");
    const secoes = Array.from(linksMenu)
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    function atualizarLinkAtivo() {
        const posicaoAtual = window.scrollY + 140;
        let idAtivo = "";

        secoes.forEach((secao) => {
            if (secao.offsetTop <= posicaoAtual) {
                idAtivo = secao.getAttribute("id");
            }
        });

        linksMenu.forEach((link) => {
            const corresponde = link.getAttribute("href") === `#${idAtivo}`;
            link.classList.toggle("ativo-js", corresponde);
        });
    }

    window.addEventListener("scroll", atualizarLinkAtivo);
    atualizarLinkAtivo();

 
    const telefoneEl = document.querySelector(".telefone-copiar");
    if (telefoneEl) {
        telefoneEl.addEventListener("click", async () => {
            const numero = "(11) 99999-9999";
            try {
                await navigator.clipboard.writeText(numero);
                let aviso = telefoneEl.querySelector(".aviso-copiado");
                if (!aviso) {
                    aviso = document.createElement("span");
                    aviso.className = "aviso-copiado";
                    aviso.style.marginLeft = "10px";
                    aviso.style.color = "#FFD700";
                    aviso.style.fontWeight = "bold";
                    telefoneEl.appendChild(aviso);
                }
                aviso.textContent = "— Copiado!";
                setTimeout(() => aviso.remove(), 2000);
            } catch {
                console.log("Telefone:", numero);
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
  
    const btnSomarDois = document.getElementById("btn-somar-dois");
    if (btnSomarDois) {
        btnSomarDois.addEventListener("click", () => {
            const valor1 = parseInt(window.prompt("Digite o valor inteiro do 1º produto (R$):"), 10);
            const valor2 = parseInt(window.prompt("Digite o valor inteiro do 2º produto (R$):"), 10);

            if (Number.isNaN(valor1) || Number.isNaN(valor2)) {
                window.alert("Por favor, informe apenas valores numéricos inteiros.");
                return;
            }

            const total = valor1 + valor2;
            window.alert(`Valor total do seu combo VIVARIUM: R$ ${total},00`);
        });
    }


    const btnSomarVarios = document.getElementById("btn-somar-varios");
    if (btnSomarVarios) {
        btnSomarVarios.addEventListener("click", () => {
            const valoresKit = [];

            while (true) {
                const entrada = window.prompt("Informe o valor inteiro do produto (R$) ou digite 's' para finalizar:");

                if (entrada === null || entrada.trim().toLowerCase() === "s") {
                    break;
                }

                const numero = parseInt(entrada, 10);
                if (!Number.isNaN(numero)) {
                    valoresKit.push(numero);
                } else {
                    window.alert("Entrada inválida. Digite um número inteiro ou 's' para sair.");
                }
            }

            let somaTotal = 0;
            for (let i = 0; i < valoresKit.length; i++) {
                somaTotal += valoresKit[i];
            }

            window.alert(
                `Itens adicionados ao kit (${valoresKit.length}): R$ ${valoresKit.join(", R$ ")}\nTotal do orçamento: R$ ${somaTotal},00`
            );
        });
    }

    
    const tituloBoasVindas = document.getElementById("titulo-boas-vindas");
    const btnAlterarTitulo = document.getElementById("btn-alterar-titulo");
    const btnAlterarFundo = document.getElementById("btn-alterar-fundo");

    if (btnAlterarTitulo && tituloBoasVindas) {
        let alternado = false;
        btnAlterarTitulo.addEventListener("click", () => {
            alternado = !alternado;
            tituloBoasVindas.textContent = alternado
                ? "VIVARIUM — Descubra a Essência do Seu Autocuidado"
                : "Bem-vindo à VIVARIUM Perfumaria & Cosméticos";
        });
    }

    if (btnAlterarFundo) {
        let modoEscuro = false;
        btnAlterarFundo.addEventListener("click", () => {
            modoEscuro = !modoEscuro;
            if (modoEscuro) {
                document.body.style.backgroundImage = "none";
                document.body.style.backgroundColor = "#1c1815";
            } else {
                document.body.style.backgroundImage = "url('VIVARIUM.jpg')";
                document.body.style.backgroundColor = "#f5efe6";
            }
        });
    }
    
    const inputPalavra = document.getElementById("input-palavra");
    const btnAdicionarPalavra = document.getElementById("btn-adicionar-palavra");
    const listaPalavras = document.getElementById("lista-palavras");

    if (inputPalavra && btnAdicionarPalavra && listaPalavras) {
        btnAdicionarPalavra.addEventListener("click", () => {
            const texto = inputPalavra.value.trim();
            if (!texto) return;

            const li = document.createElement("li");

            const span = document.createElement("span");
            span.textContent = texto;

            const btnRemover = document.createElement("button");
            btnRemover.type = "button";
            btnRemover.textContent = "X";

            btnRemover.addEventListener("click", () => {
                li.remove();
            });

            li.appendChild(span);
            li.appendChild(btnRemover);
            listaPalavras.appendChild(li);

            inputPalavra.value = "";
            inputPalavra.focus();
        });
    }

   
    const formLogin = document.getElementById("form-login");
    const campoEmail = document.getElementById("campo-email");
    const campoSenha = document.getElementById("campo-senha");
    const grupoEmail = document.getElementById("grupo-email");
    const grupoSenha = document.getElementById("grupo-senha");

    function validarCampo(input, grupo, nomeCampo) {
        const mensagemAnterior = grupo.querySelector(".mensagem-erro");
        if (mensagemAnterior) {
            mensagemAnterior.remove();
        }

        if (input.value.trim() === "") {
            input.style.border = "2px solid red";

            const erro = document.createElement("p");
            erro.className = "mensagem-erro";
            erro.textContent = `O campo ${nomeCampo} deve ser preenchido.`;
            erro.style.color = "red";
            erro.style.margin = "5px 0 0 0";
            erro.style.fontSize = "0.85rem";
            erro.style.fontWeight = "bold";

            grupo.appendChild(erro);
            return false;
        } else {
            input.style.border = "2px solid #DAA520";
            return true;
        }
    }

    if (formLogin && campoEmail && campoSenha && grupoEmail && grupoSenha) {
        formLogin.addEventListener("submit", (event) => {
            event.preventDefault();

            const emailOk = validarCampo(campoEmail, grupoEmail, "e-mail");
            const senhaOk = validarCampo(campoSenha, grupoSenha, "senha");

            if (emailOk && senhaOk) {
                window.alert("Bem-vindo(a) ao Clube VIVARIUM!");
            }
        });
    }
});
