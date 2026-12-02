
script.js — Lógica e Validação da Calculadora de PV (D&D 5e)


document.addEventListener("DOMContentLoaded", function () {
  const formCalculadora = document.getElementById("form-calculadora");
  const painelResultado = document.getElementById("painel-resultado");

  formCalculadora.addEventListener("submit", function (event) {
    event.preventDefault();

    painelResultado.innerHTML = "";
    painelResultado.className = "";


    try {
      const nivel = parseInt(document.getElementById("nivel").value, 10);
      const constituicao = parseInt(document.getElementById("constituicao").value, 10);
      const dadoVida = parseInt(document.getElementById("dado_vida").value, 10);

      if (isNaN(nivel) || isNaN(constituicao) || isNaN(dadoVida)) {
        throw new Error("Por favor, preencha todos os campos do formulário com números válidos.");
      }
      if (nivel < 1 || nivel > 20) {
        throw new Error("O nível do personagem deve ser um valor entre 1 e 20.");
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
        <p><em>Detalhamento: ${dadoVida} (DV base) + ${constituicao} (Mod. CON) no 1º nível, acrescido de ${nivel - 1} níveis com média ${mediaDadoVida + constituicao} PV/nível.</em></p>
      `;

    } catch (erro) {
      painelResultado.className = "resultado-erro";
      painelResultado.innerHTML = `
        <h3>Atenção — Dados Inválidos!</h3>
        <p>${erro.message}</p>
      `;
    }
  });
});