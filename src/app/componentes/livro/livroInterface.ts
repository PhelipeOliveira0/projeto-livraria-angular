export interface LivroInterface{
    titulo: string;
    autoria: string;
    capa: string;
    favorito: boolean;
    genero: GeneroLiterario;
}

export interface GeneroLiterario{
    id: string;
    value: string;
    livros: LivroInterface[]
}