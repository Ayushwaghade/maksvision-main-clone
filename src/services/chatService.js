/**
 * Chat Service for RAG-based AI Backend Integration
 * Supports Vector Embeddings, Vector DB, and LLM
 */

class ChatService {
  constructor(config = {}) {
    this.baseURL = config.baseURL || process.env.REACT_APP_API_BASE_URL || '/api';
    this.sessionId = this.generateSessionId();
    this.conversationHistory = [];
  }

  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Send message to RAG-enabled backend
   * @param {string} message - User message
   * @param {Object} options - Additional options
   * @returns {Promise<Object>} Response from AI
   */
  async sendMessage(message, options = {}) {
    try {
      const payload = {
        message: message.trim(),
        sessionId: this.sessionId,
        conversationHistory: this.conversationHistory,
        options: {
          useRAG: true,
          maxTokens: options.maxTokens || 500,
          temperature: options.temperature || 0.7,
          topK: options.topK || 5, // Number of relevant documents to retrieve
          ...options
        }
      };

      const response = await fetch(`${this.baseURL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getAuthToken()}`,
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Update conversation history
      this.conversationHistory.push(
        { role: 'user', content: message, timestamp: new Date().toISOString() },
        { role: 'assistant', content: data.response, timestamp: new Date().toISOString() }
      );

      // Keep conversation history manageable (last 10 exchanges)
      if (this.conversationHistory.length > 20) {
        this.conversationHistory = this.conversationHistory.slice(-20);
      }

      return {
        response: data.response,
        sources: data.sources || [], // Retrieved documents/sources
        confidence: data.confidence || null,
        processingTime: data.processingTime || null,
        sessionId: this.sessionId
      };

    } catch (error) {
      console.error('Chat service error:', error);
      throw new Error(`Failed to send message: ${error.message}`);
    }
  }

  /**
   * Upload documents for RAG knowledge base
   * @param {FileList} files - Files to upload
   * @returns {Promise<Object>} Upload result
   */
  async uploadDocuments(files) {
    try {
      const formData = new FormData();
      
      Array.from(files).forEach((file, index) => {
        formData.append(`documents`, file);
      });

      formData.append('sessionId', this.sessionId);

      const response = await fetch(`${this.baseURL}/documents/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.getAuthToken()}`,
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Document upload error:', error);
      throw error;
    }
  }

  /**
   * Get conversation history
   * @returns {Array} Conversation history
   */
  getConversationHistory() {
    return this.conversationHistory;
  }

  /**
   * Clear conversation history
   */
  clearHistory() {
    this.conversationHistory = [];
  }

  /**
   * Get authentication token (implement based on your auth system)
   * @returns {string} Auth token
   */
  getAuthToken() {
    // Implement your authentication logic here
    return localStorage.getItem('authToken') || '';
  }

  /**
   * Check if service is available
   * @returns {Promise<boolean>} Service availability
   */
  async healthCheck() {
    try {
      const response = await fetch(`${this.baseURL}/health`);
      return response.ok;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export default ChatService;