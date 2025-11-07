import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategoria from "../cardcategoria/CardCategoria";
import { useNavigate } from "react-router-dom";
import { MagnifyingGlass } from "@phosphor-icons/react";

function ListaCategorias() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    buscarCategoria();
  }, [categorias.length]);

  async function buscarCategoria() {
    try {
      setIsLoading(true);
      await buscar("/categorias", setCategorias);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate("/");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {isLoading && (
        <div className="flex justify-center w-full my-12">
          <SyncLoader color="#14B8A6" size={40} />
        </div>
      )}

      <div className="flex justify-center w-full my-8">
        <div className="container flex flex-col px-4">
          {!isLoading && categorias.length === 0 && (
            <div className="flex flex-col items-center gap-4 my-12">
              <MagnifyingGlass size={80} weight="thin" className="text-gray-400" />
              <span className="text-3xl text-center text-gray-600 font-light">
                Nenhuma Categoria foi encontrada!
              </span>
              <p className="text-lg text-gray-500">
                Comece cadastrando uma nova categoria para o sistema.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categorias.map((categoria) => (
              <CardCategoria key={categoria.id} categoria={categoria} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default ListaCategorias;
