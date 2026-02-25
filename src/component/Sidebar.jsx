const Sidebar = () => {
  return (
    <div className=" w-[20%] h-screen">
      <div className="sidebar w-[100%] h-screen bg-gray-200 p-4">
        <ul className="space-y-4 list-none">
          <li className="hover:bg-gray-300 p-2 rounded">Dashboard</li>
          <li className="hover:bg-gray-300 p-2 rounded">SEO Analysis</li>
          <li className="hover:bg-gray-300 p-2 rounded">Keyword Research</li>
          <li className="hover:bg-gray-300 p-2 rounded">Backlink Analysis</li>
          <li className="hover:bg-gray-300 p-2 rounded">
            Content Optimization
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
