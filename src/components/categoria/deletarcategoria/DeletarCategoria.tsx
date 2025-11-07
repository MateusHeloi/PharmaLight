import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { buscar, deletar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";
import { Warning, X, Check, Tag } from "@phosphor-icons/react";

function DeletarCategoria() {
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
        navigate("/");
      }
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  async function deletarCategoria() {
    setIsLoading(true);

    try {
      await deletar(`/categorias/${id}`);
      alert("Categoria apagada com sucesso!");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate('/')
      } else {
        alert("Erro ao deletar a categoria.");
      }
    }

    setIsLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/categorias");
  }

  return (
    <div className="container w-full max-w-2xl mx-auto py-12 px-4">
      <div className="flex items-center justify-center gap-3 mb-6">
        <Warning size={56} weight="fill" className="text-red-500" />
        <h1 className="text-5xl font-bold text-gray-800">Deletar Categoria</h1>
      </div>

      <p className="text-center text-xl font-semibold mb-8 text-gray-700">
        Você tem certeza que deseja apagar essa categoria?
      </p>

      <div className="border-2 border-red-300 flex flex-col rounded-2xl overflow-hidden justify-between 
                      shadow-2xl bg-white">
        <header className="py-4 px-6 bg-gradient-to-r from-red-500 to-rose-600 text-white font-bold text-2xl
                           flex items-center gap-3">
          <Tag size={28} weight="fill" />
          <span>{categoria.nome}</span>
        </header>

        <p className="p-8 text-xl bg-gradient-to-br from-gray-50 to-gray-100 h-full text-gray-700 leading-relaxed">
          {categoria.descricao}
        </p>

        <div className="flex border-t-2 border-red-200">
          <button
            className="text-white bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 
                       hover:to-gray-600 w-full py-4 flex items-center justify-center gap-2 
                       font-bold text-lg transition-all"
            onClick={retornar}
          >
            <X size={24} weight="bold" />
            <span>Não</span>
          </button>

          <button
            className="w-full text-white bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 
                       hover:to-rose-700 flex items-center justify-center gap-2 py-4 font-bold text-lg 
                       transition-all"
            onClick={deletarCategoria}
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              <>
                <Check size={24} weight="bold" />
                <span>Sim, Deletar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;
