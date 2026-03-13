const BASE_URL = 'http://localhost:8000/api/v1';
let apiToken = localStorage.getItem('apiToken') || '';

function updateTokenDisplay() {
    // Opcional: mostrar si hay token
}

function makeRequest(method, url, body = null, auth = true) {
    const headers = {
        'Accept': 'application/json'
    };
    if (auth && apiToken) {
        headers['Authorization'] = `Bearer ${apiToken}`;
    }
    if (body) {
        headers['Content-Type'] = 'application/json';
    }

    return fetch(url, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body) : null
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
    })
    .catch(error => {
        return { error: error.message };
    });
}

function displayResponse(elementId, data) {
    const element = document.getElementById(elementId);
    element.textContent = JSON.stringify(data, null, 2);
}

// Auth
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const deviceName = document.getElementById('loginDevice').value;

    makeRequest('POST', `${BASE_URL}/auth/login`, { email, password, deviceName }, false)
        .then(data => {
            if (data.token) {
                apiToken = data.token;
                localStorage.setItem('apiToken', apiToken);
                updateTokenDisplay();
            }
            displayResponse('loginResponse', data);
        });
});

document.getElementById('logoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    makeRequest('POST', `${BASE_URL}/auth/logout`)
        .then(data => {
            apiToken = '';
            localStorage.removeItem('apiToken');
            updateTokenDisplay();
            displayResponse('logoutResponse', data);
        });
});

// Characters
document.getElementById('listCharactersForm').addEventListener('submit', function(e) {
    e.preventDefault();
    makeRequest('GET', `${BASE_URL}/characters`)
        .then(data => displayResponse('listCharactersResponse', data));
});

document.getElementById('createCharacterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const body = {
        system: document.getElementById('createSystem').value,
        playerName: document.getElementById('createPlayerName').value,
        characterName: document.getElementById('createCharacterName').value,
        race: document.getElementById('createRace').value,
        class: document.getElementById('createClass').value,
        background: document.getElementById('createBackground').value,
        strength: parseInt(document.getElementById('createStrength').value),
        dexterity: parseInt(document.getElementById('createDexterity').value),
        constitution: parseInt(document.getElementById('createConstitution').value),
        intelligence: parseInt(document.getElementById('createIntelligence').value),
        wisdom: parseInt(document.getElementById('createWisdom').value),
        charisma: parseInt(document.getElementById('createCharisma').value),
        appliedModifiers: document.getElementById('createModifiers').value
    };
    makeRequest('POST', `${BASE_URL}/characters`, body)
        .then(data => displayResponse('createCharacterResponse', data));
});

document.getElementById('getCharacterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('getCharacterId').value;
    makeRequest('GET', `${BASE_URL}/characters/${id}`)
        .then(data => displayResponse('getCharacterResponse', data));
});

document.getElementById('updateCharacterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('updateCharacterId').value;
    const body = {};
    const name = document.getElementById('updateCharacterName').value;
    const strength = document.getElementById('updateStrength').value;
    if (name) body.characterName = name;
    if (strength) body.strength = parseInt(strength);
    makeRequest('PATCH', `${BASE_URL}/characters/${id}`, body)
        .then(data => displayResponse('updateCharacterResponse', data));
});

document.getElementById('deleteCharacterForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('deleteCharacterId').value;
    makeRequest('DELETE', `${BASE_URL}/characters/${id}`)
        .then(data => displayResponse('deleteCharacterResponse', data));
});

// Users
document.getElementById('listUsersForm').addEventListener('submit', function(e) {
    e.preventDefault();
    makeRequest('GET', `${BASE_URL}/users`)
        .then(data => displayResponse('listUsersResponse', data));
});

document.getElementById('createUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const body = {
        name: document.getElementById('createUserName').value,
        email: document.getElementById('createUserEmail').value,
        password: document.getElementById('createUserPassword').value,
        is_admin: document.getElementById('createUserIsAdmin').checked
    };
    makeRequest('POST', `${BASE_URL}/users`, body)
        .then(data => displayResponse('createUserResponse', data));
});

document.getElementById('getUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('getUserId').value;
    makeRequest('GET', `${BASE_URL}/users/${id}`)
        .then(data => displayResponse('getUserResponse', data));
});

document.getElementById('updateUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('updateUserId').value;
    const body = {};
    const name = document.getElementById('updateUserName').value;
    if (name) body.name = name;
    makeRequest('PATCH', `${BASE_URL}/users/${id}`, body)
        .then(data => displayResponse('updateUserResponse', data));
});

document.getElementById('deleteUserForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('deleteUserId').value;
    makeRequest('DELETE', `${BASE_URL}/users/${id}`)
        .then(data => displayResponse('deleteUserResponse', data));
});

// Errors
document.getElementById('error1Form').addEventListener('submit', function(e) {
    e.preventDefault();
    const body = {
        playerName: document.getElementById('error1PlayerName').value
    };
    makeRequest('POST', `${BASE_URL}/characters`, body)
        .then(data => displayResponse('error1Response', data));
});

document.getElementById('error2Form').addEventListener('submit', function(e) {
    e.preventDefault();
    const body = {
        system: document.getElementById('error2System').value,
        playerName: document.getElementById('error2PlayerName').value,
        characterName: document.getElementById('error2CharacterName').value,
        race: document.getElementById('error2Race').value,
        class: document.getElementById('error2Class').value,
        background: document.getElementById('error2Background').value,
        strength: parseInt(document.getElementById('error2Strength').value),
        dexterity: parseInt(document.getElementById('error2Dexterity').value),
        constitution: parseInt(document.getElementById('error2Constitution').value),
        intelligence: parseInt(document.getElementById('error2Intelligence').value),
        wisdom: parseInt(document.getElementById('error2Wisdom').value),
        charisma: parseInt(document.getElementById('error2Charisma').value)
    };
    makeRequest('POST', `${BASE_URL}/characters`, body)
        .then(data => displayResponse('error2Response', data));
});

document.getElementById('error3Form').addEventListener('submit', function(e) {
    e.preventDefault();
    const body = {
        system: document.getElementById('error3System').value,
        playerName: document.getElementById('error3PlayerName').value,
        characterName: document.getElementById('error3CharacterName').value,
        race: document.getElementById('error3Race').value,
        class: document.getElementById('error3Class').value,
        background: document.getElementById('error3Background').value,
        strength: parseInt(document.getElementById('error3Strength').value),
        dexterity: parseInt(document.getElementById('error3Dexterity').value),
        constitution: parseInt(document.getElementById('error3Constitution').value),
        intelligence: parseInt(document.getElementById('error3Intelligence').value),
        wisdom: parseInt(document.getElementById('error3Wisdom').value),
        charisma: parseInt(document.getElementById('error3Charisma').value)
    };
    makeRequest('POST', `${BASE_URL}/characters`, body)
        .then(data => displayResponse('error3Response', data));
});

document.getElementById('error4Form').addEventListener('submit', function(e) {
    e.preventDefault();
    makeRequest('GET', `${BASE_URL}/characters`, null, false)
        .then(data => displayResponse('error4Response', data));
});

document.getElementById('error5Form').addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('error5CharacterId').value;
    makeRequest('GET', `${BASE_URL}/characters/${id}`)
        .then(data => displayResponse('error5Response', data));
});

// Initialize
updateTokenDisplay();