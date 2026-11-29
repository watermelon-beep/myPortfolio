function Hero({ children }) {
    return (
        <div className="flex bg-[rgb(250,247,242)] flex-col w-full">
            {children}
        </div>
    );
}

export default Hero