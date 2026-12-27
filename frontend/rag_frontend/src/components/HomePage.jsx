const steps = [
  { title: 'Upload PDFs', description: 'Add the research papers you want to study.' },
  { title: 'Ask a question', description: 'The assistant finds the relevant passages and writes an answer.' },
  { title: 'Check the answer', description: 'See the page citations and any unsupported claims.' },
  { title: 'Confidence scoring', description: 'Each answer gets a score for how well your PDFs support it. A low score triggers another search, up to 3 rounds.' },
  { title: 'Final output', description: 'You get the answer with page citations, a confidence score and any unsupported claims marked.' },
]

function HomePage() {
  return (
    <div className="home-page">
      <nav className="home-nav" aria-label="Main navigation">
        <strong>Adaptive RAG Research Assistant</strong>
        <div className="home-links">
          <a href="#login">Log in</a>
        </div>
      </nav>
      <header className="home-hero">
        <h1>Ask questions about your research papers</h1>
        <p>Get answers from your own PDFs, with page citations, checked claims and a confidence score.</p>
        <a className="home-button" href="#register">Get started</a>
      </header>
      <main className="home-main">
        <h2>How it works</h2>
        <ol className="steps-list">
          {steps.map((step) => (
            <li key={step.title}>
              {step.title}
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </main>
      <footer className="home-footer">B.Tech project, KCC Institute of Technology &amp; Management, 2026-27</footer>
    </div>
  )
}

export default HomePage

