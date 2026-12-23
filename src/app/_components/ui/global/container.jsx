export default function Container ({children, classname}){
    return (<main className={`w-full h-auto flex md:-mt-7 md:px-70 md:pb-20 px-15 ${classname}`}>
        {children}
    </main>)
}