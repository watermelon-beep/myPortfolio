function Hero({ children }) {
    return (
        <div className="flex bg-[rgb(250,247,242)] min-h-dvh flex-col">
            {children}
        </div>
    );
}

export default Hero