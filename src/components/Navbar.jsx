function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5">
      <h1 className="text-2xl font-bold text-green-700">
        mango.
      </h1>

      <div className="hidden gap-8 md:flex">
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#community">Community</a>
      </div>

      <button className="rounded-full bg-green-700 px-6 py-3 text-white">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;