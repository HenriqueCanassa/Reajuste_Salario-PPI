

import express from 'express';

const host ='0.0.0.0'
const porta = 4000;

const server = express();



server.get('/', (req, res) => {

    const { idade, sexo, salario_base, anoContratacao, matricula } = req.query;

    if (!idade || !sexo || !salario_base || !anoContratacao || !matricula) {
        return res.send(`
            <h1>Calculadora de Reajuste Salarial</h1>
            <p>Informe os dados na URL:</p>
            <p>
            http://localhost:4000/?idade=18&sexo=F&salario_base=1700&anoContratacao=2014&matricula=12345
            </p>
        `);
    }

   
    });

     server.get('/calcular', (req,res) => {
         // Converter valores
    const idadeNum = parseInt(idade);
    const salarioNum = parseFloat(salario_base);
    const anoNum = parseInt(anoContratacao);
    const matriculaNum = parseInt(matricula);

    // Validações
    if (
        idadeNum <= 16 ||
        isNaN(salarioNum) ||
        anoNum <= 1960 ||
        matriculaNum <= 0
    ) {
        return res.send(`
            <h1>Erro</h1>
            <p>Não foi possível realizar o cálculo. Dados inválidos.</p>
        `);
    }

    
    const salarioReajustado = salarioNum * 1.10;

    res.send(`
        <h1>Resultado do Reajuste</h1>
        <p><strong>Idade:</strong> ${idadeNum}</p>
        <p><strong>Sexo:</strong> ${sexo}</p>
        <p><strong>Salário Base:</strong> R$ ${salarioNum.toFixed(2)}</p>
        <p><strong>Ano de Contratação:</strong> ${anoNum}</p>
        <p><strong>Matrícula:</strong> ${matriculaNum}</p>

        <h2 style="color: green;">
            Salário Reajustado: R$ ${salarioReajustado.toFixed(2)}
        </h2>
    `);
     });
    
   
server.listen(porta, host, () => {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});