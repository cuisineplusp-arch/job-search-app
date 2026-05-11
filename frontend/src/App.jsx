import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Pages (to be created)
function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-primary to-blue-600 text-white">
      <nav className="container py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🚀 JobMatch</h1>
        <div className="space-x-4">
          <a href="#" className="hover:underline">Features</a>
          <a href="#" className="hover:underline">About</a>
          <button className="btn-primary">Login</button>
        </div>
      </nav>

      <section className="container py-20 text-center">
        <h2 className="text-5xl font-bold mb-6">Find Your Perfect Job Match</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Intelligent job search platform that understands YOU.
          Upload your CV, let our algorithm find the best opportunities.
        </p>
        <button className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
          Get Started Free
        </button>
      </section>

      <section className="container py-16 grid md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-xl font-bold mb-2">Smart Profile</h3>
          <p>Create a comprehensive profile with your experience and skills</p>
        </div>
        <div>
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-bold mb-2">AI Matching</h3>
          <p>Our algorithm matches you with the most relevant job opportunities</p>
        </div>
        <div>
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold mb-2">Fast Results</h3>
          <p>Find your dream job 50% faster with intelligent recommendations</p>
        </div>
      </section>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        {/* More routes will be added */}
      </Routes>
    </Router>
  )
}

export default App
