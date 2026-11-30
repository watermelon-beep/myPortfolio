function List({ children }) {
    return(
        <li className=" flex 
                        min-w-30 
                        min-h-10 
                        items-center 
                        justify-center
                        hover:border-[rgb(61,51,43)] 
                        hover:border-b-2 
                        hover:transition-all 
                        hover:rounded-2xl">
            <a href="#">
                {children}
            </a>
        </li>
    ); 
}

export default List