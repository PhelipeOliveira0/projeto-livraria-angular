import { LivroInterface } from "./componentes/livro/livroInterface";

export const livros: LivroInterface[] = [
    {
    titulo: "O hobbit",
    autoria: "j r r tolkien",
    favorito: false,
    genero: {
        id: 'fantasia',
        value: 'Fantasia',
        livros: []
    },
    capa: "./capaLivros/ohobbit.jpg"
  },{
    titulo: "O senhor dos anéis",
    autoria: "j r r tolkien",
    favorito: false,
    genero: {
        id: 'fantasia',
        value: 'Fantasia',
        livros: []
    },
    capa: "./capaLivros/osenhordosaneis.jpg"
  },{
    titulo: "Sherlock Holmes: um estudo em vermelho",
    autoria: "Sir Arthur Conan Doyle",
    favorito: false,
    genero: {
        id: 'misterio',
        value: 'Mistério',
        livros: []
    },
    capa: "./capaLivros/sherlockholmes.jpg"
  },{
    titulo: "Romeu e Julieta",
    autoria: "William Shakespeare",
    favorito: false,
    genero: {
        id: 'romance',
        value: 'Romance',
        livros: []
    },
    capa: "./capaLivros/romeuejulieta.jpg"
  },{
    titulo: "Jurassic park",
    autoria: "Michael Crichton",
    favorito: false,
    genero: {
        id: 'ficcao-cientifica',
        value: 'Ficção Científica',
        livros: []
    },
    capa: "./capaLivros/jurassicpark.jpg"
  }
]