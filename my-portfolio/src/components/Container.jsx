function Container({ children }) {
    return (
        <div className="h-full
                        flex
                        flex-col
                        ml-50
                        mr-50
                        mt-10
                        gap-50">
            {children}
        </div>
    );
}

export default Container