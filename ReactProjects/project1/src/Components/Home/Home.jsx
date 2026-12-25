import Navbar from "../Navbar/Navbar"

export function Home() {
    return (

        <div className="text-center p-10 bg-gray-100 min-h-screen">
            <Navbar />
            <h1> Home Page</h1>
            <p className="text-lg text-gray-500">Welcome to the Home Page!</p>
        </div>
    )
}