function Header({ children }) {
    return(
        <div className="flex 
                        min-w-screen 
                        min-h-30 
                        text-[rgb(61,51,43)] 
                        justify-center 
                        items-center
                        font-bold">
            <ul className="flex gap-20 min-h-20 items-center justify-center">
                {children}
            </ul>
        </div>
    );
}

export default Header