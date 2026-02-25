const BigCard = ({ children }) => {
  return (
    <div className="w-[800px] h-[200px] border border-gray-200 shadow-md rounded p-4 flex items-center justify-between hover:shadow-lime-100 hover:transform hover:scale-105 transition duration-300">      
      {children}
    </div>
  )
}

export default BigCard