

const Homepage = () => {
  return (
    <div>
        <nav className="">
            <h1>Nutrivision</h1>
            <button>Login</button>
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
