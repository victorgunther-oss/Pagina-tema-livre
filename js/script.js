document.addEventListener("DOMContentLoaded", function () {

  const formCalculadora = document.getElementById("form-calculadora");
  const painelResultado = document.getElementById("painel-resultado");

  if (formCalculadora) {
    formCalculadora.addEventListener("submit", function (event) {
      event.preventDefault();
      painelResultado.innerHTML = "";
      painelResultado.className = "";

      try {
        const nivel = parseInt(document.getElementById("nivel").value, 10);
        const constituicao = parseInt(document.getElementById("constituicao").value, 10);
        const dadoVida = parseInt(document.getElementById("dado_vida").value, 10);

        if (isNaN(nivel) || isNaN(constituicao) || isNaN(dadoVida)) {
          throw new Error("Por favor, preencha todos os campos com valores válidos.");
        }

        if (nivel < 1 || nivel > 20) {
          throw new Error("O nível do personagem deve estar entre 1 e 20.");
        }

        if (constituicao < -5 || constituicao > 10) {
          throw new Error("O modificador de Constituição deve estar entre -5 e +10.");
        }

        const pvPrimeiroNivel = dadoVida + constituicao;
        const mediaDadoVida = Math.floor(dadoVida / 2) + 1;
        const pvNiveisSeguintes = (nivel - 1) * (mediaDadoVida + constituicao);

        let pvTotal = pvPrimeiroNivel + pvNiveisSeguintes;
        if (pvTotal < nivel) {
          pvTotal = nivel;
        }

        painelResultado.className = "resultado-sucesso";
        painelResultado.innerHTML = `
          <h3>Cálculo Concluído com Sucesso!</h3>
          <p>Seu personagem de <strong>Nível ${nivel}</strong> possui uma estimativa de <strong>${pvTotal} Pontos de Vida (PV)</strong> máximos.</p>
          <p><em>Detalhamento: ${dadoVida} (1º nível) + ${constituicao} (CON) + ${nivel - 1}x(${mediaDadoVida + constituicao} PV por nível extra).</em></p>
        `;

      } catch (erro) {
        painelResultado.className = "resultado-erro";
        painelResultado.innerHTML = `
          <h3>Atenção — Entrada Inválida!</h3>
          <p>${erro.message}</p>
        `;
      }
    });
  }

  const btnRolarAtributos = document.getElementById("btn-rolar-atributos");
  const painelAtributos = document.getElementById("painel-atributos");

  if (btnRolarAtributos) {
    btnRolarAtributos.addEventListener("click", function () {
      try {
        const listaAtributos = [
          "Força",
          "Destreza",
          "Constituição",
          "Inteligência",
          "Sabedoria",
          "Carisma"
        ];

        function rolarAtributoDetalhado() {
          const rolagensIndividuais = [];
          for (let i = 0; i < 4; i++) {
            rolagensIndividuais.push(Math.floor(Math.random() * 6) + 1);
          }

          const dadosOrdenados = [...rolagensIndividuais].sort((a, b) => a - b);
          const menorDado = dadosOrdenados[0];
          const dadosMantidos = dadosOrdenados.slice(1);
          const soma = dadosMantidos.reduce((total, val) => total + val, 0);

          const mod = Math.floor((soma - 10) / 2);
          const modSinal = mod >= 0 ? `+${mod}` : `${mod}`;

          return {
            rolagensIndividuais,
            menorDado,
            dadosMantidos,
            soma,
            modSinal
          };
        }

        let htmlGrade = '<div class="grid-atributos">';

        listaAtributos.forEach(function (atributo) {
          const res = rolarAtributoDetalhado();

          htmlGrade += `
            <div class="card-atributo">
              <h3>${atributo}</h3>
              <p class="valor-atributo">${res.soma}</p>
              <p class="mod-atributo">Modificador: <strong>${res.modSinal}</strong></p>
              
              <div class="detalhes-rolagem">
                <p><strong>Sorteio (4d6):</strong> [ ${res.rolagensIndividuais.join(", ")} ]</p>
                <p><strong>Descartado:</strong> <span class="dado-descartado">${res.menorDado}</span></p>
                <p><strong>Soma (3 Maiores):</strong> ${res.dadosMantidos.join(" + ")} = <strong>${res.soma}</strong></p>
              </div>
            </div>
          `;
        });

        htmlGrade += '</div>';

        painelAtributos.innerHTML = htmlGrade;

      } catch (erro) {
        painelAtributos.innerHTML = `<p class="resultado-erro">Erro na rolagem: ${erro.message}</p>`;
      }
    });
  }
});