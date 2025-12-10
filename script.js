document.addEventListener('DOMContentLoaded', (event) => {
    showSection('select-tattooer');
});

const TATTOOER_PHONES = {
    RLapis: "557181739052", 
    Redgrave: "557181558642"
};

const STUDIO_SCHEDULES = {
    RLapis: [
        "16/Dez (Ter) - 14:00",
        "18/Dez (Qui) - 09:00"
    ],
    Redgrave: [
        "17/Dez (Qua) - 10:00",
        "17/Dez (Qua) - 16:00"
    ]
};

window.showSection = function(sectionId) {
    document.querySelectorAll('.app-screen').forEach(screen => {
        screen.classList.remove('active-screen');
        screen.classList.add('hidden-screen'); 
    });
    const targetScreen = document.getElementById(sectionId);
    if (targetScreen) {
        targetScreen.classList.remove('hidden-screen');
        targetScreen.classList.add('active-screen');
    }
    window.scrollTo(0, 0); 
}

window.selectTattooer = function(tattooerKey) {
    const selectElement = document.getElementById('availableTime');
    selectElement.innerHTML = '<option value="">Selecione um horário...</option>';
    
    const schedules = STUDIO_SCHEDULES[tattooerKey];
    schedules.forEach(timeSlot => {
        const option = document.createElement('option');
        option.value = timeSlot;
        option.textContent = timeSlot;
        selectElement.appendChild(option);
    });

    const tattooerName = tattooerKey === 'RLapis' ? 'R-Lápis Tattoo (Renato)' : 'Redgrave Tattoo (Elisio)';
    document.getElementById('selectedTattooerName').value = tattooerKey;
    document.getElementById('agendarTitle').textContent = `Contato com ${tattooerName}`;
    
    showSection('agendar');
}

// Controla a visibilidade dos campos de Horário E Pagamento
window.toggleScheduleFields = function() {
    const contactType = document.getElementById('contactType').value;
    const scheduleField = document.getElementById('scheduleField');
    const paymentField = document.getElementById('paymentField');

    if (contactType === 'agendar') {
        scheduleField.classList.remove('hidden-field');
        paymentField.classList.remove('hidden-field'); // Mostra o campo de pagamento
    } else {
        scheduleField.classList.add('hidden-field');
        paymentField.classList.add('hidden-field'); // Oculta o campo de pagamento
    }
}


// Processa o formulário e envia via WhatsApp
window.submitContactForm = function() {
    const fullName = document.getElementById('fullName').value.trim();
    const phoneDDD = document.getElementById('phoneDDD').value.trim();
    const contactType = document.getElementById('contactType').value;
    const details = document.getElementById('details').value.trim();
    const selectedTattooerKey = document.getElementById('selectedTattooerName').value;

    if (!fullName || !phoneDDD || !details) {
        alert("Por favor, preencha seu nome, telefone e detalhes da tattoo.");
        return;
    }

    const adminPhoneNumber = TATTOOER_PHONES[selectedTattooerKey]; 
    let message = `*Nova Solicitação [RLapis & Redgrave]:*\nArtista: ${selectedTattooerKey}\nCliente: ${fullName}\nTelefone: ${phoneDDD}\nTipo: ${contactType === 'agendar' ? 'Agendamento' : 'Orçamento'}\nDetalhes/Ideia: ${details}`;

    // Se for agendamento, adiciona o horário e a forma de pagamento à mensagem
    if (contactType === 'agendar') {
        const timeSlot = document.getElementById('availableTime').value;
        const paymentMethod = document.getElementById('paymentMethod').value;

        if (!timeSlot) {
            alert("Por favor, selecione um horário disponível.");
            return;
        }
        message += `\n*Horário Agendado:* ${timeSlot}`;
        message += `\n*Forma Pgto:* ${paymentMethod}`;
    }
    
    // Formatação correta da URL do WhatsApp API
    const whatsappUrl = `api.whatsapp.com{adminPhoneNumber}&text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');

    alert(`Sua solicitação foi salva! Uma janela do WhatsApp (para ${selectedTattooerKey}) foi aberta para finalizar o contato.`);

    // Limpa campos e volta para a seleção inicial
    document.getElementById('fullName').value = '';
    document.getElementById('phoneDDD').value = '';
    document.getElementById('details').value = '';
    document.getElementById('contactType').value = 'orcamento';
    toggleScheduleFields();
    showSection('select-tattooer'); 
}
