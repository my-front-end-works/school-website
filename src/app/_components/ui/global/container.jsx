export default function Container ({children, classname}){
    return (
      <main
        className={`w-full min-h-screen flex mb-20 md:-mt-7 md:px-70 md:pb-20 px-15 ${classname}`}
      >
        {children}
      </main>
    );
}