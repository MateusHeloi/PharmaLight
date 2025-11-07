import { Link } from "react-router-dom"
import type Categoria from "../../../models/Categoria"
import { PencilSimple, Trash, Tag } from "@phosphor-icons/react"

interface CardCategoriaProps {
  categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="border-2 border-teal-200 flex flex-col rounded-2xl overflow-hidden justify-between 
                    shadow-lg hover:shadow-2xl transition-all hover:scale-105 bg-white">
      <header className="py-4 px-6 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold text-2xl 
                         flex items-center gap-3">
        <Tag size={28} weight="fill" />
        <span>{categoria.nome}</span>
      </header>
      
      <p className="p-8 text-xl bg-gradient-to-br from-gray-50 to-gray-100 h-full text-gray-700 leading-relaxed">
        {categoria.descricao}
      </p>

      <div className="flex border-t-2 border-teal-100">
        <Link to={`/editarcategoria/${categoria.id}`}
          className="w-full text-white bg-gradient-to-r from-amber-400 to-orange-500 
                     hover:from-amber-500 hover:to-orange-600 flex items-center justify-center gap-2 py-3
                     transition-all font-semibold">
          <PencilSimple size={20} weight="bold" />
          <button>Editar</button>
        </Link>
        
        <Link to={`/deletarcategoria/${categoria.id}`} 
              className="w-full text-white bg-gradient-to-r from-red-400 to-rose-500 
                         hover:from-red-500 hover:to-rose-600 flex items-center justify-center gap-2 py-3
                         transition-all font-semibold">
          <Trash size={20} weight="bold" />
          <button>Apagar</button>
        </Link>
      </div>
    </div>
  )
}

export default CardCategoria
