# Aplicação Fullstack de Login com Testes de Integração BDD

Este projeto demonstra uma aplicação fullstack de login com testes de integração baseados em Behavior-Driven Development (BDD), utilizando Node.js (Express), SQLite e Puppeteer com Cucumber. Ele foi totalmente criado com base no GeminiCLI, onde utilizamos o `prompt_gemini.txt` como prompt do Gemini para criação deste projeto.

A seguir mostra quais foram os passos a passos que o Gemini executou para criação deste projeto

## Passos de Criação do Projeto (Baseado em `prompt_gemini.txt`)

### 1. Configuração do Projeto

Inicialize um novo projeto Node.js e instale as dependências necessárias:

```bash
npm init -y
npm install express cors sqlite3 bcrypt @cucumber/cucumber chai puppeteer wait-on
```

### 2. Desenvolvimento do Backend (Node.js com Express e SQLite)

#### `server.js`

Crie `server.js` para configurar a aplicação Express, lidar com rotas e servir arquivos estáticos.

```javascript
// server.js
const express = require('express');
const cors = require('cors');
const db = require('./database.js');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve arquivos estáticos do diretório 'public'

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Nome de usuário e senha são obrigatórios' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (!row) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    bcrypt.compare(password, row.password_hash, (err, result) => {
      if (result) {
        res.json({ message: 'Login bem-sucedido' });
      } else {
        res.status(401).json({ error: 'Credenciais inválidas' });
      }
    });
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html')); // Serve index.html do diretório public
});

app.get('/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'dashboard.html')); // Serve dashboard.html do diretório public
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
```

#### `database.js`

Crie `database.js` para lidar com a conexão do banco de dados SQLite e a criação da tabela de usuários com um usuário de teste padrão.

```javascript
// database.js
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');

const DBSOURCE = 'db.sqlite';

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error(err.message);
    throw err;
  } else {
    console.log('Conectado ao banco de dados SQLite.');
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password_hash TEXT
    )`, (err) => {
      if (err) {
        // Tabela já criada
      } else {
        // Tabela recém-criada, criando um novo usuário
        const saltRounds = 10;
        bcrypt.hash('password123', saltRounds, (err, hash) => {
          if (err) {
            console.error('Erro ao fazer hash da senha:', err);
          } else {
            db.run('INSERT INTO users (username, password_hash) VALUES (?, ?)', ['testuser', hash], (insertErr) => {
              if (insertErr) {
                console.error('Erro ao inserir usuário padrão:', insertErr.message);
              }
            });
          }
        });
      }
    });
  }
});

module.exports = db;
```

### 3. Desenvolvimento Frontend (HTML, CSS, JavaScript)

Crie um diretório `public` para servir arquivos estáticos.

```bash
mkdir public
```

#### `public/index.html`

Crie `public/index.html` para o formulário de login.

```html
<!-- public/index.html -->
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Login</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="container">
    <h1>Login</h1>
    <form id="login-form">
      <div class="form-group">
        <label for="username">Nome de Usuário</label>
        <input type="text" id="username" name="username" required>
      </div>
      <div class="form-group">
        <label for="password">Senha</label>
        <input type="password" id="password" name="password" required>
      </div>
      <button type="button" id="login-button">Entrar</button>
    </form>
    <p id="message"></p>
  </div>
  <script src="/script.js"></script>
</body>
</html>
```

#### `public/dashboard.html`

Crie `public/dashboard.html` como o destino de redirecionamento após o login bem-sucedido.

```html
<!-- public/dashboard.html -->
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="container">
    <h1>Bem-vindo ao Dashboard!</h1>
  </div>
</body>
</html>
```

#### `public/style.css`

Crie `public/style.css` para estilização básica.

```css
/* public/style.css */
body {
  font-family: Arial, sans-serif;
  background-color: #f4f4f4;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}

.container {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  width: 300px;
  text-align: center;
}

h1 {
  color: #333;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 5px;
  color: #555;
}

input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

button {
  background-color: #007bff;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  width: 100%;
}

button:hover {
  background-color: #0056b3;
}

#message {
  margin-top: 15px;
  color: red;
}
```

#### `public/script.js`

Crie `public/script.js` para lidar com o envio do formulário de login.

```javascript
// public/script.js
const form = document.getElementById('login-form');
const message = document.getElementById('message');
const loginButton = document.getElementById('login-button');

loginButton.addEventListener('click', async (e) => {
  e.preventDefault();

  const username = form.username.value;
  const password = form.password.value;

  try {
    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    if (response.ok) {
      message.textContent = 'Login bem-sucedido!';
      window.location.href = '/dashboard.html';
    } else {
      const data = await response.json();
      message.textContent = data.error || 'Falha no login';
    }
  } catch (error) {
    message.textContent = 'Ocorreu um erro. Por favor, tente novamente.';
  }
});
```

### 4. Testes de Integração (BDD com Cucumber e Puppeteer)

#### `features/cadastro.feature`

Crie `features/cadastro.feature` para o cenário BDD.

```gherkin
# features/cadastro.feature
Funcionalidade: Autenticação de Usuário

  Cenário: Login com credenciais válidas
    Dado que eu estou na página de login
    Quando eu preencho o campo 'username' com "testuser"
    E preencho o campo 'password' com "password123"
    E clico no botão "Entrar"
    Então eu devo ser redirecionado para a página de painel principal

  Cenário: Login com credenciais inválidas
    Dado que eu estou na página de login
    Quando eu preencho o campo 'username' com "wronguser"
    E preencho o campo 'password' com "wrongpassword"
    E clico no botão "Entrar"
    Então eu devo ver a mensagem "Credenciais inválidas"
```

#### `features/step_definitions/steps.js`

Crie `features/step_definitions/steps.js` para definir as implementações dos passos.

```javascript
// features/step_definitions/steps.js
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('chai');

Before(async function () {
  await this.openBrowser();
});

After(async function () {
  await this.closeBrowser();
});

Given('I am on the login page', async function () {
  await this.page.goto('http://localhost:3000');
});

When('I fill in the {string} field with {string}', async function (field, value) {
  const selector = `#${field.toLowerCase()}`;
  await this.page.type(selector, value);
});

When('I click the {string} button', async function (buttonText) {
  await this.page.click('#login-button');
});

Then('I should be redirected to the main dashboard page', async function () {
  await this.page.waitForNavigation({ waitUntil: 'networkidle0', timeout: 10000 });
  const url = this.page.url();
  expect(url).to.include('/dashboard.html');
});

Then('I should see the message {string}', async function (expectedMessage) {
  await this.page.waitForSelector('#message');
  const actualMessage = await this.page.$eval('#message', el => el.textContent);
  expect(actualMessage).to.equal(expectedMessage);
});
```

#### `features/support/world.js`

Crie `features/support/world.js` para configurar o contexto do navegador Puppeteer.

```javascript
// features/support/world.js
const { setWorldConstructor, World } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');

class BrowserWorld extends World {
  constructor(options) {
    super(options);
  }

  async openBrowser() {
    this.browser = await puppeteer.launch({ headless: true });
    this.page = await this.browser.newPage();
  }

  async closeBrowser() {
    await this.browser.close();
  }
}

setWorldConstructor(BrowserWorld);
```

### 5. Scripts `package.json`

Atualize `package.json` com os scripts `start` e `test`, incluindo `pretest` e `posttest` para gerenciar o servidor e o banco de dados.

```json
{
  "name": "live-bdd-e-testes-de-integracao",
  "version": "1.0.0",
  "description": "Aplicação Fullstack de Login com Testes de Integração BDD",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "pretest": "rm -f db.sqlite && npm start & wait-on http://localhost:3000",
    "test": "npx @cucumber/cucumber features/**/*.feature",
    "posttest": "lsof -t -i:3000 | xargs kill"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "dependencies": {
    "@cucumber/cucumber": "^12.2.0",
    "bcrypt": "^6.0.0",
    "chai": "^6.2.0",
    "cors": "^2.8.5",
    "express": "^5.1.0",
    "puppeteer": "^24.29.1",
    "sqlite3": "^5.1.7",
    "wait-on": "^9.0.1"
  }
}
```

### 6. `.gitignore`

Crie um arquivo `.gitignore` para excluir arquivos desnecessários do controle de versão.

```
# .gitignore
node_modules/
db.sqlite
package-lock.json
.env
*.log
.cucumber/
.nyc_output/
.tmp/
```

## Como Executar

### Iniciar a Aplicação

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`.

### Executar Testes

```bash
npm test
```

Isso executará os testes BDD do Cucumber, garantindo que o servidor seja iniciado e parado corretamente para cada execução de teste.