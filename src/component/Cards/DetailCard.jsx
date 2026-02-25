const Card = ({ children }) => {
  return (
    <div className="w-[400px] h-[100px]  shadow-md rounded p-4 flex items-center justify-between hover:shadow-lime-100 hover:transform hover:scale-105 transition duration-300">      
      {children}
    </div>
  )
}

export default Card
