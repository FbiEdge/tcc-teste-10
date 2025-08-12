// Configure aqui sua URL e chave do projeto Supabase
const supabaseUrl = "SUA_URL_SUPABASE";
const supabaseKey = "SUA_CHAVE_ANON";

// Inicializa o cliente Supabase
const supabase = supabase.createClient(supabaseUrl, supabaseKey);

/**
 * Carrega as funções (roles) da tabela 'funcoes' do banco
 * e popula o select no formulário de cadastro.
 * Só roda se o select existir na página atual.
 */
async function loadRoles() {
    const select = document.getElementById("register-role");
    if (!select) return; // Sai se não estiver na página de cadastro

    let { data, error } = await supabase.from("funcoes").select("*");
    if (error) {
        console.error("Erro ao carregar funções:", error);
        return;
    }

    select.innerHTML = ""; // Limpa as opções atuais

    data.forEach(funcao => {
        let option = document.createElement("option");
        option.value = funcao.id; // Valor enviado no cadastro
        option.textContent = funcao.nome; // Texto exibido
        select.appendChild(option);
    });
}

/**
 * Função para fazer login usando email e senha.
 * Mostra mensagem de erro se algo der errado.
 * Se sucesso, redireciona para tela de sucesso.
 */
async function login() {
    const emailInput = document.getElementById("login-email");
    const senhaInput = document.getElementById("login-password");
    const errorDiv = document.getElementById("login-error");

    if (!emailInput || !senhaInput || !errorDiv) return;

    const email = emailInput.value;
    const senha = senhaInput.value;

    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });

    if (error) {
        errorDiv.textContent = "Email ou senha incorretos!";
    } else {
        // Redireciona para tela de sucesso após login
        window.location.href = "success.html";
    }
}

/**
 * Função para cadastrar um novo usuário.
 * Verifica se todos os campos estão preenchidos.
 * Tenta criar o usuário no Supabase e avisa se deu erro.
 * Se sucesso, redireciona para login.
 */
async function register() {
    const nomeInput = document.getElementById("register-name");
    const emailInput = document.getElementById("register-email");
    const senhaInput = document.getElementById("register-password");
    const funcaoSelect = document.getElementById("register-role");
    const errorDiv = document.getElementById("register-error");

    if (!nomeInput || !emailInput || !senhaInput || !funcaoSelect || !errorDiv) return;

    const nome = nomeInput.value.trim();
    const email = emailInput.value.trim();
    const senha = senhaInput.value;
    const funcao = funcaoSelect.value;

    if (!nome || !email || !senha) {
        errorDiv.textContent = "Preencha todos os campos!";
        return;
    }

    const { error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: {
            data: {
                nome,
                funcao
            }
        }
    });

    if (error) {
        errorDiv.textContent = "Erro ao cadastrar!";
    } else {
        alert("Cadastro realizado! Você será redirecionado para o login.");
        window.location.href = "login.html";
    }
}
