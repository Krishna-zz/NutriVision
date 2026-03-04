

const Homepage = () => {
  return (
    <div>
          <nav className="flex justify-between items-center px-8 py-5">
        <h1 className="text-2xl font-bold tracking-wide">
          Nutri<span className="text-green-400">Vision</span>
        </h1>
        <button className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-lg font-semibold transition">
          Login
        </button>
      </nav>
        {/* Main Body */}
        <div className="" >
            <p>This is your ultimate diet guide!!</p>
        </div>
         <section className="features">
        <div className="feature-card">
          <h3>🍗 Instant Macro Breakdown</h3>
          <p>Protein, carbs, fats & calories in seconds.</p>
        </div>

        <div className="feature-card">
          <h3>🧠 AI Health Score</h3>
          <p>Know how healthy your food really is.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Daily Tracking</h3>
          <p>Track your nutrition goals effortlessly.</p>
        </div>
      </section>
        {/* footer */}
        <div className="">
               <p>© 2026 NutriVision. Built with ❤️</p>
        </div>
    </div>
  )
}

export default Homepage
