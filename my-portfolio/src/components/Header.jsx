function Header({ children }) {
    return(
        <div className="flex 
                        min-w-screen 
                        min-h-30 
                        text-[rgb(61,51,43)] 
                        justify-end
                        items-center
                        font-bold
                        bg-[rgb(237,229,218)]">
            <ul className="flex min-h-10">
                {children}
            </ul>
        </div>
    );
}

export default Header