const fs = require('fs');

fs.writeFile('mensagem.txt', 'Node.js é poderoso! skibidi receba', (err) => {
  if (err) {
    console.error('Erro ao criar arquivo:', err);
  } else {
    console.log('Arquivo mensagem.txt criado com sucesso!');
  }
});