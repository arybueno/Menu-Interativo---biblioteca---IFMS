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

  if (livros.length === 0) {
    console.log('Nenhum livro cadastrado.');
  } else {
    livros.forEach((livro, indice) => {
      console.log(`${indice} - ${livro.getInfo()}`);
    });
  }

  break;

    case 3:
      console.log('Livros cadastrados:');

      if (livros.length === 0) {
        console.log('Nenhum livro cadastrado.');
      } else {
        livros.forEach((livro, indice) => {
          console.log(`${indice} - ${livro.getInfo()}`);
        });
      }
       let alt = parseInt(prompt('Digite o número do livro que deseja alterar: '));
      if (isNaN(alt) || alt < 0 || alt >= livros.length) {
        console.log('Número inválido!');
        break;
      }
      const novoTitulo = prompt('Digite o novo título do livro (Enter para manter): ').trim();
      const novoAutor = prompt('Digite o novo autor do livro (Enter para manter): ').trim();
      const novoGenero = prompt('Digite o novo gênero do livro (Enter para manter): ').trim();

      const novoAnoPub = prompt('Digite o novo ano de publicação (Enter para manter): ').trim();
      const novoNumPaginas = prompt('Digite o novo número de páginas (Enter para manter): ').trim();

      if (novoTitulo !== '') livros[alt].titulo = novoTitulo;
      if (novoAutor !== '') livros[alt].autor = novoAutor;
      if (novoGenero !== '') livros[alt].genero = novoGenero;

      if (novoAnoPub !== '') livros[alt].anoPub = parseInt(novoAnoPub);
      if (novoNumPaginas !== '') livros[alt].numPaginas = parseInt(novoNumPaginas);
    
      console.log('Livro alterado com sucesso!');
      break;

      case 4:
       
        const aux = new Livro();

        console.log('Média de páginas:', aux.mediaNumPaginas(livros));

        const contagem = aux.contarPorGenero(livros);

        for (let genero in contagem) {
          console.log(`${genero}: ${contagem[genero]}`);
        }

        break;
    }

}