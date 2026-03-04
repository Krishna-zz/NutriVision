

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
             <section className="flex flex-col items-center text-center mt-24 px-6">
        <h2 className="text-5xl font-extrabold leading-tight max-w-3xl">
          Scan Your Food.
          <span className="text-green-400"> Know Your Nutrition.</span>
        </h2>

        <p className="mt-6 text-slate-400 max-w-xl">
          Upload a photo of any food and instantly get calories, protein,
          carbs, fats, and a smart AI-powered health score.
        </p>

        <div className="mt-10">
          <label className="cursor-pointer bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg">
            📸 Upload Food Image
            <input type="file" className="hidden" />
          </label>
        </div>
      </section>

       <section className="flex flex-col items-center text-center mt-24 px-6">
        <h2 className="text-5xl font-extrabold leading-tight max-w-3xl">
          Scan Your Food.
          <span className="text-green-400"> Know Your Nutrition.</span>
        </h2>

        <p className="mt-6 text-slate-400 max-w-xl">
          Upload a photo of any food and instantly get calories, protein,
          carbs, fats, and a smart AI-powered health score.
        </p>

        <div className="mt-10">
          <label className="cursor-pointer bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-semibold text-lg transition shadow-lg">
            📸 Upload Food Image
            <input type="file" className="hidden" />
          </label>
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
