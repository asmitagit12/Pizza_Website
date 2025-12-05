const Navbar = () => {
  return (
    <nav className="sticky top-0 z-40 bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-orange-600 flex items-center justify-center text-white font-bold">
            P
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            Pizza<span className="text-orange-600">App</span>
          </h1>
        </div>
        <div className="hidden md:block text-sm text-gray-500">
          Deliciously Customizable
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
