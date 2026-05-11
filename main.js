const prompt = require('prompt-sync')();
const Livro = require('./Livro');

const livros = [];

let opcao = '';

while (opcao != 0){
  console.log('1 - Cadastrar livro');
  console.log('2 - Listar livros');
  console.log('3 - Alterar livro');
  console.log('4 - Estatísticas');
  console.log('0 - Sair');
  opcao= parseInt(prompt('Digite a opção desejada: '));


if (isNaN(opcao)) {
    console.log('Digite apenas números!');
    continue;
  }

  switch (opcao) {
    case 1:
      const titulo = prompt('Digite o título do livro: ');
      const autor = prompt('Digite o autor do livro: ');
      const genero = prompt('Digite o gênero do livro: ');
      const anoPub = parseInt(prompt('Digite o ano de publicação do livro: '));
      const numPaginas = parseInt(prompt('Digite o número de páginas do livro: '));
      const livro = new Livro(titulo, autor, genero,anoPub,numPaginas
);
      livros.push(livro);
      console.log('Livro cadastrado com sucesso!');
      break;

    case 2:
      console.log('Livros cadastrados:');
      for (let i = 0; i < livros.length; i++) {
        console.log(livros[i].getInfo());
      }
      break;

    case 3:
  }
}