function Home() {
    return(
        <div className="flex flex-col gap-20">
            <div className="flex h-180">
                <div className="    w-1/2 
                                  bg-[rgb(237,229,218)] 
                                    rounded-tl-4xl 
                                    rounded-bl-4xl 
                                    flex items-center 
                                    justify-center 
                                    flex-col">
                    <img src="src/assets/images/meow-removebg-preview.png" alt="" className=" h-170 w-150 rounded-3xl -translate-x-3"/>
                </div>
                <div className="    w-dvh
                                  bg-[rgb(61,51,43)] 
                                    rounded-br-4xl 
                                    rounded-tr-4xl 
                                    flex 
                                    flex-col 
                                    items-center 
                                    justify-center 
                                    pl-20 
                                    pr-10">
                    <h1 className="text-white font-clash font-bold text-7xl tracking-widest">
                        Hi, I'm Kian John Frances Abante
                    </h1>
                    <h2 className="font-clash font-normal tracking-widest text-3xl text-[rgb(237,229,218)] leading-15 -translate-x-36">
                        Aspiring Web Developer
                    </h2>
                    <p className="text-white text-1xl">
                        I enjoy creating functional, clean, and user-friendly websites while continuously learning new technologies.
                    </p>
                    <div className="flex mt-20 justify-evenly w-full">
                        <button className="min-h-17 min-w-50 bg-[rgb(166,138,100)] rounded-2xl text-[rgb(237,229,218)] font-bold">View my Work</button>
                        <button className="min-h-17 min-w-50 rounded-2xl text-[rgb(166,138,100)] font-bold border-[rgb(166,138,100)] border-2">Contact Me</button>
                    </div>
                </div>
            </div>
            <div className="h-screen w-dvh bg-amber-300">

            </div>
        </div>
    );
}

export default Home