const Navbar = () => {
  return (
    <div className="navbar h-16">
      <nav className="navbar w-[100%] h-16 bg-gray-800 text-white flex items-center justify-between px-4">
        <h2>SEO Analysis Dashboard</h2>
        <div className="flex items-center">
          <img
            className="rounded-[50%] w-[50px] h-[50px]"
            src="https://static.vecteezy.com/system/resources/thumbnails/029/271/062/small/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"
            alt="Profile"
          />
          <h4 className="ml-2">NOMI</h4>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
