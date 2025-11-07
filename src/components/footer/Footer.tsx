import { FacebookLogo, InstagramLogo, LinkedinLogo, Heart } from "@phosphor-icons/react"


function Footer() {

    const data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-gradient-to-r from-teal-700 via-cyan-700 to-blue-700 text-white">
                <div className="container flex flex-col items-center py-6">
                    <div className="flex items-center gap-2 text-xl font-bold mb-2">
                        <span>Pharma Light</span>
                        <Heart size={24} weight="fill" className="text-red-400" />
                    </div>
                    <p className='text-base opacity-90'>
                        Cuidando da sua saúde com leveza e qualidade | Copyright © {data}
                    </p>
                    <p className='text-sm mt-3 mb-2 opacity-80'>Conecte-se conosco nas redes sociais</p>
                    <div className='flex gap-4'>
                        <a href="https://www.linkedin.com/in/seu_usuario" target="_blank" 
                           className="hover:scale-110 transition-transform hover:text-blue-300">
                            <LinkedinLogo size={40} weight='bold' />
                        </a>
                        <a href="https://www.instagram.com/seu_usuario" target="_blank"
                           className="hover:scale-110 transition-transform hover:text-pink-300">
                            <InstagramLogo size={40} weight='bold' />
                        </a>
                        <a href="https://www.facebook.com/seu_usuario" target="_blank"
                           className="hover:scale-110 transition-transform hover:text-blue-300">
                            <FacebookLogo size={40} weight='bold' />
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer
