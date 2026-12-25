function Navbar() {
    return (
        <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
            <h1 className="text-2xl font-bold">MyWebsite</h1>
            <ul className="flex space-x-6">
                <li><a href="#" className="hover:text-gray-200">Home</a></li>
                <li><a href="#" className="hover:text-gray-200">About</a></li>
                <li><a href="#" className="hover:text-gray-200">Contact Us</a></li>
            </ul>
        </nav>
    );
}

export default Navbar;
