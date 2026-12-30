# Adaptive RAG-Based Research Assistant

A research assistant that answers questions from your own PDFs, with page citations, hallucination detection and a confidence score.

## Screenshots

### Home
![Home page](screenshot-home.png)

### Log in
![Login page](screenshot-login.png)

### Upload documents
![Welcome screen for uploading PDFs](screenshot-upload.png)

### Chat with a sample document
![Chat screen with sidebar and sample answer](screenshot-chat.png)

## Data flow

![Animated data flow of the project](flow.svg)

1. **Indexing:** uploaded PDFs are split into chunks (about 50 tokens overlap), embedded and stored.
2. **Retrieval and generation:** the most relevant passages are retrieved and an LLM drafts an answer.
3. **Verification:** each claim is checked against the passages using natural language inference (NLI).
4. **Scoring:** a trained model turns similarity, entailment and relevance into a confidence score.
5. **Adaptive loop:** a low score triggers another retrieval and answer, up to 3 rounds.

## Planned features

- Upload, manage and delete research PDFs
- Page-level citations with supporting evidence
- Unsupported claims clearly marked
- Adjustable confidence threshold

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React 19, Vite, CSS |
| Backend | Java 21, Spring Boot, Spring Security, Spring Data JPA  |
| LLM integration | Spring AI  |
| Database | MySQL , chromaDB |
| Embeddings, vector store, NLI, confidence model |
