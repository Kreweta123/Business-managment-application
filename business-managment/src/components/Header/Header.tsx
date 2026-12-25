function Header() {
    return (
        <header className="w-full bg-gray-50 p-4 flex justify-between items-center">

            <div className="w-1/2 flex justify-start">
                <select className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                    <option>Szukaj</option>
                </select>
            </div>

            <div className="w-1/2 flex justify-end items-center gap-4">
                <button className="bg-green-800 text-white px-5 py-2 rounded-lg hover:bg-green-900 transition-colors">
                    Import Excel
                </button>

                <button className="bg-gray-200 text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                    C
                </button>
            </div>

        </header>
    );
}

export default Header;