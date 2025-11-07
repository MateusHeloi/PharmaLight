import ListaCategorias from "../../components/categoria/listacategoria/ListaCategoria"
import { Sparkle, ShieldCheck, Clock } from "@phosphor-icons/react"

function Home() {
    return (
        <>
            <div className="bg-gradient-to-br from-teal-500 via-cyan-500 to-blue-500 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-6 items-center justify-center py-12 px-8">
                        <div className="flex items-center gap-3">
                            <Sparkle size={48} weight="fill" className="text-yellow-300" />
                            <h2 className='text-6xl font-bold tracking-tight'>
                                Pharma Light
                            </h2>
                        </div>
                        <p className='text-2xl text-center font-light'>
                            Saúde e bem-estar com leveza e modernidade
                        </p>
                        
                        <div className="flex flex-col gap-3 mt-4 w-full">
                            <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg">
                                <ShieldCheck size={32} weight="fill" />
                                <span className="text-lg">Produtos certificados e seguros</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg">
                                <Clock size={32} weight="fill" />
                                <span className="text-lg">Atendimento rápido e eficiente</span>
                            </div>
                        </div>

                        <div className="flex justify-around gap-4 mt-4">
                            <button className='rounded-full text-white bg-white/30 hover:bg-white/40
                                            border-white border-2 py-3 px-8 font-semibold
                                            transition-all hover:scale-105 shadow-lg'
                                >
                                Explorar Produtos
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-center items-center">
                        <img
                            src="https://i.imgur.com/VRyZQtm.png"
                            alt="Pharma Light - Farmácia Moderna"
                            className='w-3/4 drop-shadow-2xl'
                        />
                    </div>
                </div>
            </div>
            
            <div className="bg-gradient-to-b from-gray-50 to-white py-8">
                <div className="container mx-auto px-4">
                    <h3 className="text-4xl font-bold text-center text-gray-800 mb-8">
                        Nossas Categorias
                    </h3>
                    <ListaCategorias />
                </div>
            </div>
        </>
    )
}

export default Home
