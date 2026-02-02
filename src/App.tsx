function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex w-full flex-col items-center justify-center px-4">
      {/* Logo */}
      <div className="mb-8 animate-pulse">
        <img 
          src="/logo.png" 
          alt="Rich Uncle Logo" 
          className="h-32 w-auto md:h-40 lg:h-48 drop-shadow-2xl"
        />
      </div>
      
      {/* Main Heading */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent text-center animate-gradient bg-[length:200%_auto]">
        This Website is Under Construction
      </h1>
      

      
      {/* Animated Progress Bar */}
      <div className="w-full max-w-md mb-8">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-progress"></div>
        </div>
      </div>
      
      {/* Coming Soon Badge */}
      <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-800/50 backdrop-blur-sm border border-cyan-500/30 rounded-full shadow-lg">
        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-ping"></div>
        <div className="w-2 h-2 bg-cyan-500 rounded-full absolute"></div>
        <span className="text-cyan-400 font-semibold ml-2">Coming Soon</span>
      </div>
      
      {/* Footer */}
      <p className="mt-12 text-sm text-gray-600">
        © 2026 Rich Uncle. All rights reserved.
      </p>
    </div>
  )
}

export default App
