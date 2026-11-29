function List({ children }) {
    return(
        <li className=" flex 
                        justify-center 
                        min-w-40 
                        min-h-20 
                        items-center 
                        hover:border-[rgb(61,51,43)] 
                        hover:border-2 
                        hover:transition-all 
                        hover:rounded-2xl">
            <a href="#">
                {children}
            </a>
        </li>
    ); 
}

export default List