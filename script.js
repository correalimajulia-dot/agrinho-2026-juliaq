function calcularConsumo() {
    const aparelho = document.getElementById('aparelho').value;
    const potencia = parseFloat(document.getElementById('potencia').value);
    const horas = parseFloat(document.getElementById('horas').value);
    const custo = parseFloat(document.getElementById('custo').value);
  
    if (!aparelho || potencia <= 0 || horas < 0 || custo < 0) {
      alert("Preencha todos os campos corretamente!");
      return;
    }
  
    // Consumo em kWh
    const consumoDiario = (potencia * horas) / 1000;
    const consumoMensal = consumoDiario * 30;
    const consumoAnual = consumoDiario * 365;
  
    // Custo
    const custoDiario = consumoDiario * custo;
    const custoMensal = consumoMensal * custo;
    const custoAnual = consumoAnual * custo;
  
    // Economia hipotética: reduzir 1 hora por dia
    const economia = ((potencia * 1) / 1000) * custo * 30;
  
    document.getElementById('consumoDiario').textContent = `Consumo diário: ${consumoDiario.toFixed(2)} kWh - Custo: R$ ${custoDiario.toFixed(2)}`;
    document.getElementById('consumoMensal').textContent = `Consumo mensal: ${consumoMensal.toFixed(2)} kWh - Custo: R$ ${custoMensal.toFixed(2)}`;
    document.getElementById('consumoAnual').textContent = `Consumo anual: ${consumoAnual.toFixed(2)} kWh - Custo: R$ ${custoAnual.toFixed(2)}`;
    document.getElementById('economia').textContent = `Economia ao reduzir 1 hora por dia: R$ ${economia.toFixed(2)}`;
  }
  
  function limparFormulario() {
    document.getElementById('consumoForm').reset();
    document.getElementById('consumoDiario').textContent = '';
    document.getElementById('consumoMensal').textContent = '';
    document.getElementById('consumoAnual').textContent = '';
    document.getElementById('economia').textContent = '';
  }