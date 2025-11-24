// ===== CONFIGURACAO DOS USUARIOS =====
const USERS = {
    'a7f3e9c2': { name: 'Saulo', avatar: '\u{1F468}\u200D\u{1F4BC}' },
    'b2d8f4a1': { name: 'Sabrina', avatar: '\u{1F469}\u200D\u{1F3A8}' },
    'c9e1a5f7': { name: 'Rose', avatar: '\u{1F469}\u200D\u{1F33E}' },
    'd4b7c2e8': { name: 'Izabela', avatar: '\u{1F467}' }
};

// ===== LISTA DE PRESENTES POR PESSOA =====
const GIFTS_DATABASE = {
    'Saulo': [
        { id: 's1', icon: '\u{1FA73}', name: 'Bermuda para academia G/44', description: 'Bermuda para academia, futebol e outros esportes - tamanho G ou 44' },
        { id: 's2', icon: '\u{1F45F}', name: 'Cuecas box', description: 'Cuecas box confortaveis' },
        { id: 's3', icon: '\u{1F455}', name: 'Camisas para esportes GG', description: 'Camisas para praticas de esportes e academia - tamanho GG' }
    ],
    'Sabrina': [
        { id: 'sb1', icon: '\u{1F33A}', name: 'Vaso de buganville', description: 'Vaso de buganville branca ou rosa - Emporio das Plantas de Betim' },
        { id: 'sb2', icon: '\u{1F48D}', name: 'Pulseira, brinco ou colar prata', description: 'Uma pulseira, brinco ou colar prata - a Taci esta vendendo' },
        { id: 'sb3', icon: '\u{1F4D6}', name: 'Livro da Jesus Copy', description: 'Um livro da loja Jesus Copy' }
    ],
    'Rose': [
        { id: 'r1', icon: '\u{1F455}', name: 'Blusa UV manga comprida M', description: 'Blusa UV manga comprida tamanho M cor clara' },
        { id: 'r2', icon: '\u{1FA74}', name: 'Chinelo havaianas', description: 'Chinelo havaianas correias grossas numero 35/36' },
        { id: 'r3', icon: '\u{1F3D6}', name: 'Blusa UV para praia M', description: 'Blusa UV manga comprida tamanho M para ser usada em praia' }
    ],
    'Izabela': [
        { id: 'i1', icon: '\u{1F3CB}', name: 'Conjunto academia P', description: 'Conjunto academia tamanho P (com o topper de alca fina)' },
        { id: 'i2', icon: '\u{1F456}', name: 'Calca jeans skiny 36', description: 'Calca jeans skiny lisa escura tamanho 36 (na feira do eldorado tem baratinha)' },
        { id: 'i3', icon: '\u{1F33F}', name: 'Planta jiboia', description: 'Uma planta jiboia' },
        { id: 'i4', icon: '\u{1F48D}', name: 'Acessorios prata da Taci', description: 'Acessorios prata da Taci' }
    ]
};

// ===== ESTADO GLOBAL =====
let currentUser = null;
let currentUserHash = null;
let selections = {};
let isFirebaseReady = false;

// ===== INICIALIZACAO =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Pegar o hash da URL
    const urlParams = new URLSearchParams(window.location.search);
    currentUserHash = urlParams.get('user');

    // Validar usuario
    if (!currentUserHash || !USERS[currentUserHash]) {
        showInvalidUserMessage();
        return;
    }

    currentUser = USERS[currentUserHash];

    // Renderizar nome do usuario
    renderUserName();

    // Inicializar Firebase e carregar dados
    initializeFirebase();
}

function showInvalidUserMessage() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 16px; text-align: center; box-shadow: 0 4px 16px rgba(0,0,0,0.15);">
            <div style="font-size: 4rem; margin-bottom: 1rem;">\u{1F385}</div>
            <h2 style="color: #c41e3a; margin-bottom: 1rem;">Ops! Link Invalido</h2>
            <p style="color: #666;">Este link nao e valido. Verifique com a pessoa que compartilhou o link.</p>
        </div>
    `;
    document.getElementById('infoBanner').style.display = 'none';
    document.getElementById('mySelections').style.display = 'none';
}

// ===== FIREBASE =====
function initializeFirebase() {
    // Verificar se o Firebase foi inicializado no firebase-config.js
    if (typeof selectionsRef === 'undefined') {
        console.error('Firebase nao configurado! Verifique o arquivo firebase-config.js');
        showFirebaseError();
        return;
    }

    // Escutar mudancas em tempo real no banco de dados
    selectionsRef.on('value', (snapshot) => {
        const data = snapshot.val();
        selections = data || {};
        isFirebaseReady = true;

        // Atualizar interface
        renderGiftCards();
        renderMySelections();
    }, (error) => {
        console.error('Erro ao carregar dados do Firebase:', error);
        showFirebaseError();
    });
}

function showFirebaseError() {
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = `
        <div style="background: white; padding: 2rem; border-radius: 16px; text-align: center; box-shadow: 0 4px 16px rgba(0,0,0,0.15);">
            <div style="font-size: 4rem; margin-bottom: 1rem;">\u{1F6A7}</div>
            <h2 style="color: #c41e3a; margin-bottom: 1rem;">Configuracao Necessaria</h2>
            <p style="color: #666; margin-bottom: 1rem;">O Firebase ainda nao foi configurado.</p>
            <p style="color: #666;">Por favor, siga as instrucoes no arquivo <strong>FIREBASE-SETUP.md</strong></p>
        </div>
    `;
}

// ===== RENDERIZACAO =====
function renderUserName() {
    const userNameElement = document.getElementById('userName');
    userNameElement.textContent = `Ola, ${currentUser.name}! ${currentUser.avatar}`;
}

function renderGiftCards() {
    if (!isFirebaseReady) return;

    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = '';

    // Filtrar pessoas (excluir o usuario atual)
    const otherPeople = Object.keys(GIFTS_DATABASE).filter(person => person !== currentUser.name);

    otherPeople.forEach(person => {
        const gifts = GIFTS_DATABASE[person];
        const personAvatar = getPersonAvatar(person);

        const personCard = document.createElement('div');
        personCard.className = 'person-card';

        personCard.innerHTML = `
            <div class="person-header">
                <div class="person-avatar">${personAvatar}</div>
                <h2 class="person-name">${person}</h2>
            </div>
            <div class="gifts-grid" id="gifts-${person}">
                ${renderGifts(person, gifts)}
            </div>
        `;

        mainContent.appendChild(personCard);
    });
}

function renderGifts(person, gifts) {
    return gifts.map(gift => {
        const isSelectedByMe = isGiftSelectedByCurrentUser(person, gift.id);
        const isSelectedByOther = isGiftSelectedByOthers(person, gift.id);

        let statusClass = '';
        let statusText = '';

        if (isSelectedByMe) {
            statusClass = 'selected';
            statusText = '<span class="gift-status">\u2713 Voce escolheu este presente!</span>';
        } else if (isSelectedByOther) {
            statusClass = 'blocked';
            statusText = '<span class="gift-status">\u2717 Ja foi escolhido por alguem</span>';
        }

        return `
            <div class="gift-item ${statusClass}"
                 data-person="${person}"
                 data-gift-id="${gift.id}"
                 onclick="handleGiftClick('${person}', '${gift.id}')">
                <div class="gift-content">
                    <div class="gift-icon">${gift.icon}</div>
                    <div class="gift-details">
                        <div class="gift-name">${gift.name}</div>
                        <div class="gift-description">${gift.description}</div>
                        ${statusText}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderMySelections() {
    if (!isFirebaseReady) return;

    const selectionsList = document.getElementById('selectionsList');
    const mySelections = getMySelections();

    if (mySelections.length === 0) {
        selectionsList.innerHTML = '<p class="no-selections">Voce ainda nao escolheu nenhum presente.</p>';
        return;
    }

    selectionsList.innerHTML = mySelections.map(selection => {
        const gift = findGiftById(selection.person, selection.giftId);
        const date = new Date(selection.timestamp);
        const formattedDate = date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="selection-item">
                <div class="selection-person">${gift.icon} Para: ${selection.person}</div>
                <div class="selection-gift">${gift.name}</div>
                <div class="selection-date">Escolhido em: ${formattedDate}</div>
            </div>
        `;
    }).join('');
}

// ===== MANIPULACAO DE CLIQUES =====
function handleGiftClick(person, giftId) {
    if (!isFirebaseReady) {
        alert('Aguarde, carregando dados...');
        return;
    }

    const isSelectedByMe = isGiftSelectedByCurrentUser(person, giftId);
    const isSelectedByOther = isGiftSelectedByOthers(person, giftId);

    // Se ja foi escolhido por outra pessoa, nao permitir
    if (isSelectedByOther && !isSelectedByMe) {
        alert('Ops! Alguem ja escolheu este presente.');
        return;
    }

    if (isSelectedByMe) {
        // Desmarcar
        removeSelection(person, giftId);
    } else {
        // Marcar
        addSelection(person, giftId);
    }
}

// ===== GERENCIAMENTO DE SELECOES (FIREBASE) =====
function addSelection(person, giftId) {
    const giftPath = `${person}/${giftId}`;

    // Usar transaction para evitar conflitos (race condition)
    selectionsRef.child(giftPath).transaction((currentValue) => {
        // Se ja existe e nao foi escolhido por mim, cancelar
        if (currentValue !== null && currentValue.selectedBy !== currentUserHash) {
            return; // Aborta a transacao
        }

        // Se nao existe ou foi escolhido por mim, pode atualizar
        return {
            selectedBy: currentUserHash,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        };
    }, (error, committed, snapshot) => {
        if (error) {
            console.error('Erro ao salvar selecao:', error);
            alert('Erro ao salvar. Tente novamente.');
        } else if (!committed) {
            alert('Ops! Alguem escolheu este presente antes de voce.');
            // Os dados serao atualizados automaticamente pelo listener
        } else {
            console.log('Presente selecionado com sucesso!');
        }
    });
}

function removeSelection(person, giftId) {
    const giftPath = `${person}/${giftId}`;

    // Verificar se realmente foi escolhido por mim antes de remover
    selectionsRef.child(giftPath).transaction((currentValue) => {
        if (currentValue && currentValue.selectedBy === currentUserHash) {
            return null; // Remove o item
        }
        return currentValue; // Nao faz nada
    });
}

function isGiftSelectedByCurrentUser(person, giftId) {
    return selections[person]?.[giftId]?.selectedBy === currentUserHash;
}

function isGiftSelectedByOthers(person, giftId) {
    const selection = selections[person]?.[giftId];
    return selection && selection.selectedBy !== currentUserHash;
}

function getMySelections() {
    const mySelections = [];

    for (const person in selections) {
        for (const giftId in selections[person]) {
            if (selections[person][giftId].selectedBy === currentUserHash) {
                mySelections.push({
                    person,
                    giftId,
                    timestamp: selections[person][giftId].timestamp
                });
            }
        }
    }

    // Ordenar por data (mais recente primeiro)
    return mySelections.sort((a, b) => b.timestamp - a.timestamp);
}

// ===== FUNCOES AUXILIARES =====
function getPersonAvatar(personName) {
    const avatars = {
        'Saulo': '\u{1F468}\u200D\u{1F4BC}',
        'Sabrina': '\u{1F469}\u200D\u{1F3A8}',
        'Rose': '\u{1F469}\u200D\u{1F33E}',
        'Izabela': '\u{1F467}'
    };
    return avatars[personName] || '\u{1F381}';
}

function findGiftById(person, giftId) {
    return GIFTS_DATABASE[person].find(gift => gift.id === giftId);
}

// ===== CONSOLE INFO =====
console.log('\u{1F384} Amigo Oculto de Natal - Sistema Carregado!');
console.log('\u{1F4CB} Links para compartilhar:');
console.log('');
Object.entries(USERS).forEach(([hash, user]) => {
    const url = `${window.location.origin}${window.location.pathname}?user=${hash}`;
    console.log(`${user.avatar} ${user.name}: ${url}`);
});
console.log('');
console.log('\u2705 Usando Firebase Realtime Database para sincronizacao em tempo real!');
console.log('\u{1F512} Sistema com prevencao de conflitos - apenas uma pessoa pode escolher cada presente.');
