const Input = ({ id, type, placeholder, className, children }) => {
    return (
        <span className={`flex flex-row gap-[2px] ${className}  `}>
            <input id={id} type={type} placeholder={placeholder} className={` p-[10px] border-1 border-border-color  text-text-primary outline-none transition-all duration-300  rounded-[10px] `} />
            {children}
        </span>
    )
}

export default Input