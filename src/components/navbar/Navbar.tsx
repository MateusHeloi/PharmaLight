import { Link } from "react-router-dom";
import { Pill, List, Plus } from "@phosphor-icons/react";

function Navbar() {
  return (
    <>
      <div
        className="w-full flex justify-center py-5 shadow-lg
            			   bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white"
      >
        <div className="container flex justify-between items-center text-lg mx-8">
          <Link to="/home" className="flex items-center gap-3 text-2xl font-bold hover:scale-105 transition-transform">
            <Pill size={36} weight="fill" />
            <span className="tracking-wide">Pharma Light</span>
          </Link>

          <div className="flex gap-6 items-center">
            <Link to='/categorias' className='flex items-center gap-2 hover:bg-white/20 px-4 py-2 rounded-lg transition-all'>
              <List size={24} weight="bold" />
              <span>Categorias</span>
            </Link>
            <Link to='/cadastrarcategoria' className='flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all'>
              <Plus size={24} weight="bold" />
              <span>Nova Categoria</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
