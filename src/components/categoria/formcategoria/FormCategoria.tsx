import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";
import { FloppyDisk, Tag } from "@phosphor-icons/react";

function FormCategoria() {
  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate('/')
      }
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value,
    });
  }

  function retornar() {
    navigate("/categorias");
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);

    if (id !== undefined) {
      try {
        await atualizar(`/categorias`, categoria, setCategoria);
        alert('A Categoria foi atualizada com sucesso!')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        if (error.toString().includes("401")) {
          
          navigate('/')
        } else {
          alert('Erro ao atualizar categoria!')
        }
      }
    } else {
      try {
        await cadastrar(`/categorias`, categoria, setCategoria);
        alert("A Categoria foi cadastrada com sucesso!");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (error: any) {
        if (error.toString().includes("401")) {
          
          navigate('/')
        } else {
          alert('Erro ao cadastrar categoria!')
        }
      }
    }

    setIsLoading(false);
    retornar();
  }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto py-12 px-4">
      <div className="flex items-center gap-3 mb-8">
        <Tag size={48} weight="fill" className="text-teal-600" />
        <h1 className="text-5xl font-bold text-gray-800">
          {id === undefined ? "Cadastrar Categoria" : "Editar Categoria"}
        </h1>
      </div>

      <form className="w-full max-w-2xl flex flex-col gap-6 bg-white shadow-2xl rounded-2xl p-10 border-2 border-teal-100" 
            onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome" className="text-lg font-semibold text-gray-700 flex items-center gap-2">
            <Tag size={20} weight="bold" className="text-teal-600" />
            Nome da Categoria
          </label>
          <input
            type="text"
            placeholder="Digite o nome da categoria"
            name="nome"
            className="border-2 border-teal-300 rounded-lg p-4 text-lg focus:border-teal-500 
                       focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
            value={categoria.nome}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />

          <label htmlFor="descricao" className="text-lg font-semibold text-gray-700 mt-4">
            Descrição da Categoria
          </label>
          <input
            type="text"
            placeholder="Digite a descrição da categoria"
            name="descricao"
            className="border-2 border-teal-300 rounded-lg p-4 text-lg focus:border-teal-500 
                       focus:outline-none focus:ring-2 focus:ring-teal-200 transition-all"
            value={categoria.descricao}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

        <button
          className="rounded-full text-white bg-gradient-to-r from-teal-500 to-cyan-600 
                     hover:from-teal-600 hover:to-cyan-700 w-2/3 py-4 mx-auto flex justify-center 
                     items-center gap-3 font-bold text-lg shadow-lg hover:shadow-xl 
                     transition-all hover:scale-105 mt-4"
          type="submit"
        >
          {isLoading ? (
            <ClipLoader color="#ffffff" size={24} />
          ) : (
            <>
              <FloppyDisk size={24} weight="bold" />
              <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;
