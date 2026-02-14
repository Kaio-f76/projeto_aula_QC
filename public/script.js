const API_URL = 'http://localhost:3001/api/users';
const userForm = document.getElementById('userForm');
const usersList = document.getElementById('usersList');
const formMessage = document.getElementById('formMessage');
const usersMessage = document.getElementById('usersMessage');
const userIdField = document.getElementById('userId');
const submitBtn = document.getElementById('submitBtn');

function showMessage(element, message, type) {
    element.innerHTML = `<div class="message ${type}">${message}</div>`;
    setTimeout(() => element.innerHTML = '', 5000);
}

function clearForm() {
    userForm.reset();
    userIdField.value = '';
    submitBtn.textContent = 'Cadastrar Usuário';
    document.querySelectorAll('#userForm input').forEach(input => input.classList.remove('valid', 'invalid'));
}

function validateField(input) {
    if (!input.value.trim() && input.required) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        return false;
    }
    if (input.type === 'email') {
        const re = /\S+@\S+\.\S+/;
        if (!re.test(input.value.trim())) {
            input.classList.add('invalid');
            input.classList.remove('valid');
            return false;
        }
    }
    input.classList.add('valid');
    input.classList.remove('invalid');
    return true;
}

document.querySelectorAll('#userForm input').forEach(input =>
    input.addEventListener('input', () => validateField(input))
);

// Submissão do formulário
userForm.addEventListener('submit', async e => {
    e.preventDefault();
    let valid = true;
    document.querySelectorAll('#userForm input').forEach(input => {
        if (!validateField(input)) valid = false;
    });
    if (!valid) {
        showMessage(formMessage, '❌ Preencha todos os campos corretamente.', 'error');
        return;
    }

    const id = userIdField.value;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password || !id) {
        if (password !== confirmPassword) {
            showMessage(formMessage, '❌ Senha e confirmação não coincidem.', 'error');
            document.getElementById('password').classList.add('invalid');
            document.getElementById('confirmPassword').classList.add('invalid');
            return;
        }
    }

    const payload = { name, email };
    if (password) payload.password = password;

    try {
        const response = await fetch(id ? `${API_URL}/${id}` : API_URL, {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await response.json();
        if (response.ok) {
            showMessage(formMessage, `✅ ${data.message || (id ? 'Usuário atualizado!' : 'Usuário cadastrado!')}`, 'success');
            if (id) updateUserDOM(data.user || { id, ...payload });
            else addUserDOM(data.user || { id: Date.now(), ...payload });
            clearForm();
        } else {
            showMessage(formMessage, `❌ ${data.message || 'Erro ao salvar usuário'}`, 'error');
        }
    } catch (err) {
        console.error(err);
        showMessage(formMessage, '❌ Erro ao conectar com o servidor.', 'error');
    }
});

// Carregar usuários
async function loadUsers() {
    try {
        usersList.innerHTML = `<div class="loading">Carregando usuários...</div>`;
        const response = await fetch(API_URL);
        const data = await response.json();

        if (response.ok && data.data && data.data.length > 0) {
            // limpa a lista antes de adicionar os cards
            usersList.innerHTML = '';
            data.data.forEach(addUserDOM);
            showMessage(usersMessage, `✅ ${data.count} usuário(s) encontrado(s)`, 'success');
        } else {
            // se não houver usuários, mostra apenas o estado vazio
            usersList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-title">Nenhum usuário cadastrado</div>
                </div>
            `;
        }
    } catch (err) {
        console.error(err);
        usersList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-title">Erro de conexão</div>
            </div>
        `;
        showMessage(usersMessage, '❌ Erro ao conectar com o servidor.', 'error');
    }
}


// Criar card do usuário
function addUserDOM(u) {
    const div = document.createElement('div');
    div.className = 'user-item';
    div.id = `user-${String(u.id)}`;
    div.innerHTML = `
        <div class="user-header"><h3>${u.name}</h3><span class="user-badge">ID: ${u.id}</span></div>
        <div class="user-details"><div>Email: ${u.email}</div></div>
        <div class="user-actions">
            <button class="edit-btn" data-id="${u.id}">Editar</button>
            <button class="delete-btn" data-id="${u.id}">Excluir</button>
        </div>
    `;
    usersList.appendChild(div);
}

// Atualizar card
function updateUserDOM(u) {
    const div = document.getElementById(`user-${String(u.id)}`);
    if (div) {
        div.querySelector('.user-header h3').textContent = u.name;
        div.querySelector('.user-details div').textContent = `Email: ${u.email}`;
    }
}

// Delegação de eventos (editar/excluir)
usersList.addEventListener('click', async e => {
    const id = e.target.dataset.id;
    if (!id) return;

    if (e.target.classList.contains('edit-btn')) {
        // Editar via backend
        try {
            const response = await fetch(`${API_URL}/${id}`);
            const data = await response.json();
            if (response.ok) {
                const u = data.data;
                userIdField.value = u.id;
                document.getElementById('name').value = u.name;
                document.getElementById('email').value = u.email;
                document.getElementById('password').value = '';
                document.getElementById('confirmPassword').value = '';
                submitBtn.textContent = 'Atualizar Usuário';
            } else {
                showMessage(formMessage, `❌ ${data.message || 'Erro ao buscar usuário'}`, 'error');
            }
        } catch (err) {
            console.error(err);
            showMessage(formMessage, '❌ Erro ao conectar com o servidor.', 'error');
        }
    } else if (e.target.classList.contains('delete-btn')) {
        // Excluir
        if (!confirm('Deseja realmente excluir este usuário?')) return;
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            let data = {};
            if (response.status !== 204) {
                data = await response.json();
            }
            if (response.ok) {
                showMessage(formMessage, data.message || '✅ Usuário excluído com sucesso!', 'success');
                const div = document.getElementById(`user-${String(id)}`);
                if (div) div.remove();
            } else {
                showMessage(formMessage, `❌ ${data.message || 'Erro ao excluir usuário'}`, 'error');
            }
        } catch (err) {
            console.error(err);
            showMessage(formMessage, '❌ Erro ao conectar com o servidor.', 'error');
        }
    }
});

document.addEventListener('DOMContentLoaded', loadUsers);
