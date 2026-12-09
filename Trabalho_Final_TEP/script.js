// Dados embutidos para funcionar sem servidor (Plano B)
const dados = [
    {
        "linha": "501 - Anita Ferraz - São Cristóvão / Centro",
        "horarios": ["05:30", "06:10", "06:50", "07:30", "08:10", "09:00", "10:00", "11:00", "12:00",
                     "12:30", "13:20", "14:00", "15:00", "15:40", "16:25", "16:55", "17:30", "18:05",
                     "18:30", "19:40", "21:20"]
    },
    {
        "linha": "502 - Socopo - Cidade Jardim / São Cristóvão",
        "horarios": ["05:45", "06:25", "07:05", "07:45", "08:25", "09:15", "10:15", "11:15", "12:30",
                     "13:35", "14:50", "16:40", "17:00", "17:50", "18:30", "19:00"]
    },
    {
        "linha": "518 - Pedra Mole - Vila do Avião / São Cristóvão",
        "horarios": ["06:00", "06:40", "07:20", "08:00", "08:40", "09:30", "10:30", "11:30", "12:15",
                     "13:40", "15:20", "16:05", "17:10", "17:50", "19:00", "19:50", "21:40"]
    },
    {
        "linha": "521 - Nova Teresina - Vila do Avião / São Cristóvão",
        "horarios": ["06:15", "06:55", "07:35", "08:15", "08:55", "09:45", "10:45", "11:45", "12:20",
                     "12:50", "13:20", "13:50", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00",
                     "17:30", "18:00", "18:30", "19:10", "21:30"]
    }
];

// Pega a div onde os dados serão inseridos
const app = document.getElementById('app');

// Cria a lista na tela
dados.forEach(linha => {
    const div = document.createElement('div');
    div.className = 'linha';
    div.innerHTML = `<h2>${linha.linha}</h2>
                     <div class="horarios">
                        ${linha.horarios.map(h => `<span class="horario">${h}</span>`).join('')}
                     </div>`;
    app.appendChild(div);
});