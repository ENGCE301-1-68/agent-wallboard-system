// services/api.js - Version 4.0 (Backend v1.2 Compatible)

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
let authToken = null;

// ========================================
// Authentication Token Management
// ========================================

export const setAuthToken = (token) => {
  authToken = token;
  console.log('✅ Auth token set');
};

export const clearAuthToken = () => {
  authToken = null;
  console.log('🗑️ Auth token cleared');
};

export const getAuthToken = () => authToken;

// ========================================
// Authentication APIs
// ========================================

/**
 * ✅ Updated: Login with username (Backend v1.2)
 * @param {string} username - User username (AG001, SP001, etc.)
 * @returns {Promise<Object>} Login response
 */
export const loginAgent = async (username) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }
    
    // Handle token from response
    if (data.success && data.user) {
      const token = data.user.token || data.token;
      if (token) {
        setAuthToken(token);
      }
    }
    
    console.log('✅ Login successful');
    return data;
  } catch (error) {
    console.error('❌ Login API Error:', error);
    throw error;
  }
};

/**
 * Logout
 */
export const logoutAgent = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    clearAuthToken();
    console.log('✅ Logout successful');
    return data;
  } catch (error) {
    console.error('❌ Logout API Error:', error);
    clearAuthToken();
    throw error;
  }
};

// ========================================
// Message APIs
// ========================================

/**
 * ✅ Updated: Get messages by username
 * @param {string} username - User username
 * @param {number} limit - Number of messages to retrieve
 * @param {boolean} unreadOnly - Get only unread messages
 * @returns {Promise<Object>} Messages data
 */
export const getMessages = async (username, limit = 50, unreadOnly = false) => {
  try {
    if (!authToken) {
      throw new Error('Not authenticated');
    }

    const url = `${API_BASE_URL}/messages/agent/${username}?limit=${limit}&unreadOnly=${unreadOnly}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to get messages');
    }
    
    console.log(`✅ Loaded ${data.messages?.length || 0} messages`);
    return data;
  } catch (error) {
    console.error('❌ Get Messages API Error:', error);
    throw error;
  }
};

/**
 * Mark message as read
 */
export const markMessageAsRead = async (messageId) => {
  try {
    if (!authToken) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/messages/${messageId}/read`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to mark message as read');
    }
    
    return data;
  } catch (error) {
    console.error('❌ Mark Read API Error:', error);
    throw error;
  }
};

// ========================================
// Agent Status APIs
// ========================================

/**
 * ✅ Updated: Update agent status by username
 * @param {string} username - User username
 * @param {string} status - New status (Available, Busy, Break, Offline)
 * @returns {Promise<Object>} Status update response
 */
export const updateAgentStatus = async (username, status) => {
  try {
    if (!authToken) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/agents/${username}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({ status })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to update status');
    }
    
    console.log('✅ Status updated:', status);
    return data;
  } catch (error) {
    console.error('❌ Update Status API Error:', error);
    throw error;
  }
};

/**
 * Get status history
 */
export const getStatusHistory = async (username, limit = 50) => {
  try {
    if (!authToken) {
      throw new Error('Not authenticated');
    }

    const response = await fetch(`${API_BASE_URL}/agents/${username}/history?limit=${limit}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${authToken}`
      }
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'Failed to get status history');
    }
    
    return data;
  } catch (error) {
    console.error('❌ Get Status History API Error:', error);
    throw error;
  }
};

// ========================================
// Health Check
// ========================================

/**
 * Check server health
 */
export const checkServerHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/health`, {
      method: 'GET'
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error('Server health check failed');
    }
    
    console.log('✅ Server healthy');
    return data;
  } catch (error) {
    console.error('❌ Health Check Error:', error);
    throw error;
  }
};