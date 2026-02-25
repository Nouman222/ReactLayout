const WorkCard = ({ children }) => {
  return (
    <div className="w-[400px] h-[200px]  shadow-md rounded p-4 flex items-center justify-center hover:shadow-lime-100 hover:transform hover:scale-105 transition duration-300">      
      {children}
    </div>
  )
}

export default WorkCard
