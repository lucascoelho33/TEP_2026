// Teste simples: verifica se a lista de horários não está vazia
const horarios = require('../horarios.json');

function testarHorarios() {
    console.log("Iniciando testes do Pedra Mole Bus...");

    if (horarios.length === 0) {
        console.error("Falha: Nenhuma linha encontrada.");
    } else {
        console.log("Sucesso: Linhas carregadas.");
    }

    if (horarios[0].horarios.length > 0) {
        console.log("Sucesso: Horários da primeira linha existem.");
    } else {
        console.error("Falha: Linha sem horários.");
    }

    if (horarios[0].linha === "501 - Anita Ferraz - São Cristovão / Centro") {
        console.log("[OK] Sucesso: O nome da linha está correto.");
    } else {
        console.error("[ERRO] Falha: O nome da linha não confere.");
    }
}

testarHorarios();