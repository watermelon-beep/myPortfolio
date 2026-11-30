function About() {
    const imgClass = "w-120 h-140 bg-[rgb(237,229,218)] p-5 rounded-2xl";
    return (
        <div>
            <h1 className="font-bold text-4xl text-[rgb(61,51,43)] leading-15">
            About Me
            </h1>
            <p className="">
                Hi, I'm Kian, a third-year IT student who loves building websites and systems that solve real problems.<br/> 
                I started programming in school, and since then I've been turning what I learn into projects I can be proud of.
            </p>
            <div className="flex justify-between mt-10">
                <img className={imgClass} src="src/assets/images/meow-removebg-preview.png" alt="" />
                <img className={imgClass} src="src/assets/images/meow-removebg-preview.png" alt="" />
                <img className={imgClass} src="src/assets/images/meow-removebg-preview.png" alt="" />
            </div>
            <div className="flex gap-30 mt-50 bg-[rgb(237,229,218)] pl-10 pr-10 pb-10 rounded-2xl">
                <div className="flex flex-col items-baseline gap-20 justify-center">
                    <h1 className="text-4xl font-bold mt-20 text-[rgb(61,51,43)] border-b-2">
                        What I build?
                    </h1>
                    <p className="mt-10 flex items-center text-2xl">
                        I've built a Lost and Found System, a Patient Record System for a barangay health clinic, and an elementary school portal.<br/>
                        Working on these taught me how to plan a system from start to finish, <br/> from designing the database and data flow to building a clean, 
                        easy-to-use interface.
                    </p>
                    <button className="border-[rgb(61,51,43)] border-b-2 min-h-10 min-w-40 font-bold text-[rgb(61,51,43)] rounded-2xl transition-opacity hover:opacity-50">My Skills</button>
                </div>
                <img className="" src="src/assets/images/meow-removebg-preview.png" alt="" />
            </div>
            <div>

            </div>
        </div>
        
    );
}

export default About