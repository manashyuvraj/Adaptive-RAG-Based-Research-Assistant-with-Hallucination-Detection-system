import { useEffect, useRef, useState } from 'react'
import './WorkspacePage.css'

const examples = [
  {
    id: 'sample-1',
    name: 'sample_paper_1.pdf',
    example: true,
    questions: [{ question: 'What is Retrieval-Augmented Generation?', answer: 'It retrieves relevant passages and gives them to the language model to help ground its answer.', page: 2 }],
  },
  {
    id: 'sample-2',
    name: 'sample_paper_2.pdf',
    example: true,
    questions: [{ question: 'Can a RAG system still hallucinate?', answer: 'Yes. A model can ignore or misread retrieved passages, so claims still need checking.', page: 3 }],
  },
]

function UploadButton({ children, onFiles }) {
  return (
    <label className="workspace-button upload-button">
      {children}
      <input
        type="file"
        accept=".pdf,application/pdf"
        multiple
        onChange={(event) => {
          onFiles(event.target.files)
          event.target.value = ''
        }}
      />
    </label>
  )
}

function DocumentSidebar({ documents, activeId, onSelect, onRemove, onFiles, threshold, setThreshold }) {
  return (
    <aside className="workspace-sidebar" id="document-sidebar">
      <h2>Documents</h2>
      <UploadButton onFiles={onFiles}>Upload PDF</UploadButton>
      <strong>Recent documents</strong>
      <ul className="document-list">
        {documents.map((doc) => (
          <li key={doc.id} className={doc.id === activeId ? 'selected' : ''}>
            <button className="document-name" type="button" onClick={() => onSelect(doc.id)} title={doc.example ? 'Example document' : doc.name}>
              {doc.name}
            </button>
            <button className="remove-document" type="button" onClick={() => onRemove(doc.id)} aria-label={`Remove ${doc.name}`}>×</button>
          </li>
        ))}
      </ul>
      {documents.length === 0 && <p className="workspace-muted">No documents yet.</p>}
      <div className="workspace-settings">
        <h2>Settings</h2>
        <label htmlFor="confidence-threshold">Confidence threshold: {threshold.toFixed(2)}</label>
        <input id="confidence-threshold" type="range" min="0" max="1" step="0.05" value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
        <p>Max re-retrieval rounds: 3</p>
      </div>
    </aside>
  )
}

function WelcomeUpload({ onFiles, onStart, fileCount }) {
  const [dragging, setDragging] = useState(false)

  return (
    <main className="workspace-welcome">
      <h1>Welcome</h1>
      <p>Ask questions about your research papers, with verified answers, page citations and a confidence score.</p>
      <div
        className={`workspace-drop ${dragging ? 'dragging' : ''}`}
        onDragOver={(event) => { event.preventDefault(); setDragging(true) }}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false) }}
        onDrop={(event) => { event.preventDefault(); setDragging(false); onFiles(event.dataTransfer.files) }}
      >
        <p>Drag and drop PDF files here, or</p>
        <UploadButton onFiles={onFiles}>Browse files</UploadButton>
        <small>Supported: text-based research PDFs</small>
      </div>
      <button className="workspace-button" type="button" disabled={!fileCount} onClick={onStart}>Start asking</button>
      <small>{fileCount ? `${fileCount} PDF(s) added.` : 'Add at least one PDF to continue.'}</small>
    </main>
  )
}

function AnswerCard({ item }) {
  return (
    <article className="answer-card">
      <strong>{item.page ? 'Sample answer' : 'Answer'}</strong>
      <p>{item.answer || 'The backend is not connected yet. The answer and its page citations will appear here.'}{item.page && ` [sample, p. ${item.page}]`}</p>
      <div className="answer-tags">
        <span>Confidence: {item.page ? '0.80 (example)' : 'not scored'}</span>
        <span>Re-retrieval rounds: 0</span>
        <span>Supported claims: {item.page ? 1 : 0}</span>
        <span>Flagged claims: 0</span>
      </div>
      <details>
        <summary>Show supporting evidence</summary>
        <p>{item.page ? 'Example only. Real evidence passages will appear here.' : 'No evidence yet.'}</p>
      </details>
    </article>
  )
}

function QuestionWorkspace({ document, onAsk }) {
  const [question, setQuestion] = useState('')
  const chatRef = useRef(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [document.id, document.questions.length])

  function handleAsk(event) {
    event.preventDefault()
    const text = question.trim()
    if (!text) return
    onAsk(text)
    setQuestion('')
  }

  return (
    <main className="question-workspace">
      <div className="question-heading">
        <strong>{document.name}{document.example ? ' (example)' : ''}</strong>
      </div>
      <div className="workspace-chat" ref={chatRef} aria-live="polite">
        {document.questions.length === 0 && <p className="workspace-muted">Ask your first question about this document.</p>}
        {document.questions.map((item, index) => (
          <div className="chat-turn" key={index}>
            <div className="question-bubble">{item.question}</div>
            <AnswerCard item={item} />
          </div>
        ))}
      </div>
      <form className="question-form" onSubmit={handleAsk}>
        <input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Type your question here" aria-label="Question" required />
        <button className="workspace-button" type="submit">Ask</button>
      </form>
    </main>
  )
}

function WorkspacePage() {
  const [documents, setDocuments] = useState(examples)
  const [activeId, setActiveId] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [view, setView] = useState('welcome')
  const [threshold, setThreshold] = useState(0.7)
  const [notice, setNotice] = useState('')
  const active = documents.find((doc) => doc.id === activeId)

  function addFiles(list) {
    const pdfs = Array.from(list).filter((file) => file.name.toLowerCase().endsWith('.pdf'))
    if (!pdfs.length) {
      setNotice('Please choose a PDF file.')
      return
    }
    const additions = pdfs.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      file,
      questions: [],
    }))
    setDocuments((current) => [...additions, ...current])
    setActiveId(additions[0].id)
    setNotice('')
  }

  function removeDocument(id) {
    const remaining = documents.filter((doc) => doc.id !== id)
    setDocuments(remaining)
    if (id === activeId) {
      setActiveId(null)
      setView('welcome')
    }
    setNotice('')
  }

  function selectDocument(id) {
    setActiveId(id)
    setView('questions')
    setNotice('')
    if (window.matchMedia('(max-width: 700px)').matches) setSidebarOpen(false)
  }

  function askQuestion(question) {
    setDocuments((current) => current.map((doc) => doc.id === activeId
      ? { ...doc, questions: [...doc.questions, { question }] }
      : doc))
  }

  const uploadedCount = documents.filter((doc) => !doc.example).length

  return (
    <div className="workspace-page">
      <header className="workspace-header">
      <button className="sidebar-toggle" type="button" aria-label="Show or hide sidebar" aria-controls="document-sidebar" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(!sidebarOpen)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16" />
        </svg>
      </button>
      <strong>Adaptive RAG Research Assistant</strong>
      </header>
      {sidebarOpen && (
        <DocumentSidebar documents={documents} activeId={activeId} onSelect={selectDocument} onRemove={removeDocument} onFiles={addFiles} threshold={threshold} setThreshold={setThreshold} />
      )}
      <div className="workspace-body">
        {view === 'questions' && active ? (
          <QuestionWorkspace key={active.id} document={active} onAsk={askQuestion} />
        ) : (
          <WelcomeUpload fileCount={uploadedCount} onFiles={addFiles} onStart={() => { setView('questions'); setNotice('') }} />
        )}
        {notice && <p className="workspace-notice" role="status">{notice}</p>}
      </div>
    </div>
  )
}

export default WorkspacePage

