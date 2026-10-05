
export default function PageNotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#f9f9f9]">
            <h1 className="text-6xl font-bold text-[#1d1d1d] mb-4">404</h1>
            <p className="text-xl text-[#555] mb-8">Oops! The page you're looking for doesn't exist.</p>
            <a href="/" className="px-6 py-3 bg-[#111] text-white rounded hover:bg-[#333] transition duration-300">Go Back Home</a>
        </div>
    );
}