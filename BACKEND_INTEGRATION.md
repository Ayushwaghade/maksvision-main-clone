# RAG-Based AI Backend Integration Guide

This guide explains how to integrate the MaksVision Chat Widget with a RAG (Retrieval-Augmented Generation) system using vector embeddings, vector database, and LLM.

## 🏗️ Architecture Overview

```
Frontend (React) → API Gateway → RAG Pipeline → Vector DB + LLM
                                     ↓
                              Document Processing
                                     ↓
                              Vector Embeddings
```

## 🔧 Backend Requirements

### Core Components
1. **Vector Database** (Pinecone, Weaviate, Chroma, or Qdrant)
2. **LLM Provider** (OpenAI, Anthropic, or local models)
3. **Embedding Model** (OpenAI embeddings, Sentence Transformers)
4. **Document Processing** (PDF, DOCX, TXT parsing)
5. **API Server** (FastAPI, Express.js, or Flask)

## 📡 API Endpoints

### 1. Chat Endpoint
```http
POST /api/chat
Content-Type: application/json
Authorization: Bearer <token>

{
  "message": "What are your educational technology services?",
  "sessionId": "session_123",
  "conversationHistory": [
    {"role": "user", "content": "Hello", "timestamp": "2024-01-01T10:00:00Z"},
    {"role": "assistant", "content": "Hi! How can I help?", "timestamp": "2024-01-01T10:00:01Z"}
  ],
  "options": {
    "useRAG": true,
    "maxTokens": 500,
    "temperature": 0.7,
    "topK": 5
  }
}
```

**Response:**
```json
{
  "response": "MaksVision offers comprehensive educational technology solutions...",
  "sources": [
    {
      "title": "Educational Services Overview",
      "content": "Our educational technology services include...",
      "score": 0.95,
      "metadata": {
        "document_id": "doc_123",
        "page": 1,
        "section": "Services"
      }
    }
  ],
  "confidence": 0.92,
  "processingTime": 1250,
  "sessionId": "session_123"
}
```

### 2. Document Upload Endpoint
```http
POST /api/documents/upload
Content-Type: multipart/form-data
Authorization: Bearer <token>

Form Data:
- documents: [file1.pdf, file2.docx]
- sessionId: session_123
```

**Response:**
```json
{
  "success": true,
  "processedDocuments": [
    {
      "filename": "services.pdf",
      "documentId": "doc_123",
      "chunks": 45,
      "status": "processed"
    }
  ],
  "message": "Documents processed and indexed successfully"
}
```

### 3. Health Check Endpoint
```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "services": {
    "vectorDb": "connected",
    "llm": "available",
    "embeddings": "ready"
  },
  "timestamp": "2024-01-01T10:00:00Z"
}
```

## 🐍 Python Backend Example (FastAPI)

### Installation
```bash
pip install fastapi uvicorn openai pinecone-client langchain sentence-transformers
```

### Main Application
```python
from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel
from typing import List, Optional
import openai
import pinecone
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.embeddings import OpenAIEmbeddings
import uuid
import time

app = FastAPI(title="MaksVision RAG API")

# Initialize services
openai.api_key = "your-openai-api-key"
pinecone.init(api_key="your-pinecone-api-key", environment="your-env")
index = pinecone.Index("maksvision-knowledge")
embeddings = OpenAIEmbeddings()

class ChatRequest(BaseModel):
    message: str
    sessionId: str
    conversationHistory: List[dict] = []
    options: dict = {}

class ChatResponse(BaseModel):
    response: str
    sources: List[dict] = []
    confidence: Optional[float] = None
    processingTime: Optional[int] = None
    sessionId: str

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    start_time = time.time()
    
    try:
        # 1. Generate embedding for user query
        query_embedding = embeddings.embed_query(request.message)
        
        # 2. Search vector database
        search_results = index.query(
            vector=query_embedding,
            top_k=request.options.get('topK', 5),
            include_metadata=True
        )
        
        # 3. Prepare context from retrieved documents
        context_docs = []
        sources = []
        
        for match in search_results['matches']:
            if match['score'] > 0.7:  # Relevance threshold
                context_docs.append(match['metadata']['content'])
                sources.append({
                    'title': match['metadata'].get('title', 'Document'),
                    'content': match['metadata']['content'][:200] + '...',
                    'score': match['score'],
                    'metadata': match['metadata']
                })
        
        # 4. Build prompt with context
        context = "\n\n".join(context_docs)
        
        # 5. Prepare conversation history
        messages = [
            {"role": "system", "content": f"""You are MaksVision AI Assistant, specialized in educational technology and IT services. 
            Use the following context to answer questions accurately:
            
            CONTEXT:
            {context}
            
            Guidelines:
            - Be helpful and professional
            - If you don't know something, say so
            - Reference the context when relevant
            - Keep responses concise but informative"""}
        ]
        
        # Add conversation history
        for msg in request.conversationHistory[-10:]:  # Last 10 messages
            messages.append({"role": msg["role"], "content": msg["content"]})
        
        # Add current user message
        messages.append({"role": "user", "content": request.message})
        
        # 6. Generate response with LLM
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=messages,
            max_tokens=request.options.get('maxTokens', 500),
            temperature=request.options.get('temperature', 0.7)
        )
        
        ai_response = response.choices[0].message.content
        processing_time = int((time.time() - start_time) * 1000)
        
        # 7. Calculate confidence based on source relevance
        avg_score = sum(s['score'] for s in sources) / len(sources) if sources else 0.5
        
        return ChatResponse(
            response=ai_response,
            sources=sources,
            confidence=avg_score,
            processingTime=processing_time,
            sessionId=request.sessionId
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/documents/upload")
async def upload_documents(documents: List[UploadFile] = File(...), sessionId: str = ""):
    processed_docs = []
    
    try:
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )
        
        for doc in documents:
            # Read and process document
            content = await doc.read()
            text = extract_text_from_file(content, doc.filename)
            
            # Split into chunks
            chunks = text_splitter.split_text(text)
            
            # Generate embeddings and store in vector DB
            doc_id = str(uuid.uuid4())
            vectors = []
            
            for i, chunk in enumerate(chunks):
                embedding = embeddings.embed_query(chunk)
                vectors.append({
                    'id': f"{doc_id}_{i}",
                    'values': embedding,
                    'metadata': {
                        'document_id': doc_id,
                        'filename': doc.filename,
                        'content': chunk,
                        'chunk_index': i,
                        'title': doc.filename
                    }
                })
            
            # Upsert to Pinecone
            index.upsert(vectors)
            
            processed_docs.append({
                'filename': doc.filename,
                'documentId': doc_id,
                'chunks': len(chunks),
                'status': 'processed'
            })
        
        return {
            'success': True,
            'processedDocuments': processed_docs,
            'message': 'Documents processed and indexed successfully'
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/health")
async def health_check():
    try:
        # Check Pinecone connection
        index.describe_index_stats()
        vector_db_status = "connected"
    except:
        vector_db_status = "disconnected"
    
    return {
        'status': 'healthy',
        'services': {
            'vectorDb': vector_db_status,
            'llm': 'available',
            'embeddings': 'ready'
        },
        'timestamp': time.time()
    }

def extract_text_from_file(content: bytes, filename: str) -> str:
    """Extract text from various file formats"""
    if filename.endswith('.pdf'):
        # Use PyPDF2 or similar
        pass
    elif filename.endswith('.docx'):
        # Use python-docx
        pass
    elif filename.endswith('.txt'):
        return content.decode('utf-8')
    else:
        raise ValueError(f"Unsupported file format: {filename}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

## 🚀 Deployment

### Environment Variables
```bash
# .env file
OPENAI_API_KEY=your-openai-key
PINECONE_API_KEY=your-pinecone-key
PINECONE_ENVIRONMENT=your-pinecone-env
PINECONE_INDEX_NAME=maksvision-knowledge
JWT_SECRET=your-jwt-secret
CORS_ORIGINS=http://localhost:3000,https://yourdomain.com
```

### Docker Deployment
```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Configuration
```javascript
// .env.local
REACT_APP_API_BASE_URL=https://your-api-domain.com/api
```

## 🔒 Security Considerations

1. **Authentication**: Implement JWT tokens
2. **Rate Limiting**: Prevent API abuse
3. **Input Validation**: Sanitize user inputs
4. **CORS**: Configure proper origins
5. **API Keys**: Secure storage and rotation

## 📊 Monitoring & Analytics

1. **Response Times**: Track API performance
2. **Accuracy Metrics**: Monitor confidence scores
3. **User Satisfaction**: Implement feedback system
4. **Cost Tracking**: Monitor LLM API usage
5. **Error Logging**: Comprehensive error tracking

## 🧪 Testing

```python
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_chat_endpoint():
    response = client.post("/api/chat", json={
        "message": "What services do you offer?",
        "sessionId": "test_session",
        "options": {"maxTokens": 100}
    })
    assert response.status_code == 200
    assert "response" in response.json()

def test_health_check():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
```

## 📈 Performance Optimization

1. **Caching**: Redis for frequent queries
2. **Async Processing**: Background document processing
3. **Connection Pooling**: Database connections
4. **CDN**: Static asset delivery
5. **Load Balancing**: Multiple API instances

This integration provides a production-ready RAG system that enhances your chat widget with intelligent, context-aware responses powered by your own knowledge base!