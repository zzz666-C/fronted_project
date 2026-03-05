import store from '../store';
import { loginSuccess, logout } from '../store/authSlice';

// 前端 API 服务层
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'; // 后端服务地址

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const customFetch = async (endpoint, options = {}) => {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);

    // 拦截 401
    if (response.status === 401) {
      // 如果是登录或刷新请求本身失败，直接返回，不重试
      if (url.includes('/auth/login') || url.includes('/auth/refresh')) {
        return response;
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          config.headers['Authorization'] = `Bearer ${token}`;
          return fetch(url, config);
        });
      }

      isRefreshing = true;
      const refreshToken = localStorage.getItem('refreshToken');

      if (!refreshToken) {
        store.dispatch(logout());
        return response;
      }

      try {
        const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refreshToken })
        });

        const refreshData = await refreshResponse.json();

        if (refreshResponse.ok && refreshData.session) {
          const { access_token, refresh_token: newRefreshToken } = refreshData.session;
          
          store.dispatch(loginSuccess({
            token: access_token,
            refreshToken: newRefreshToken,
            user: refreshData.user
          }));

          processQueue(null, access_token);
          
          // 重试原请求
          config.headers['Authorization'] = `Bearer ${access_token}`;
          return fetch(url, config);
        } else {
          throw new Error('Refresh failed');
        }
      } catch (error) {
        processQueue(error, null);
        store.dispatch(logout());
        return response;
      } finally {
        isRefreshing = false;
      }
    }

    return response;
  } catch (error) {
    throw error;
  }
};

export const productService = {
  // 获取所有产品
  getAllProducts: async () => {
    try {
      const response = await customFetch('/products');
      console.log('API Response Status:', response.status); 
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      console.log('API Response Data:', data); 
      return data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // 获取单个产品
  getProductById: async (id) => {
    try {
      const response = await customFetch(`/products/${id}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return await response.json();
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  }
};

export const authService = {
  // 注册
  register: async (credentials) => {
    try {
      const response = await customFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }
      return data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  // 登录
  login: async (credentials) => {
    try {
      const response = await customFetch('/auth/login', {//发起登录请求
        method: 'POST',
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      return data;//返回登录成功的数据
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // 刷新 Token
  refreshToken: async (refreshToken) => {
     try {
        const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: refreshToken })
        });
        if (!response.ok) throw new Error('Refresh failed');
        return await response.json();
     } catch (error) {
         throw error;
     }
  },

  // 获取用户信息
  getProfile: async (token) => {
    try {
      const response = await customFetch('/auth/profile', {
        method: 'GET',
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch profile');
      return data;
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  },

  // 更新用户信息
  updateProfile: async (token, updates) => {
    try {
      const response = await customFetch('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(updates),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to update profile');
      return data;
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }
};

export const artworkService = {
  // 获取所有作品
  getAllArtworks: async () => {
    try {
      const response = await customFetch('/artworks');
      if (!response.ok) throw new Error('Failed to fetch artworks');
      return await response.json();
    } catch (error) {
      console.error('Get artworks error:', error);
      throw error;
    }
  },

  // 获取单个作品
  getArtworkById: async (id) => {
    try {
      const response = await customFetch(`/artworks/${id}`);
      if (!response.ok) throw new Error('Failed to fetch artwork');
      return await response.json();
    } catch (error) {
      console.error('Get artwork error:', error);
      throw error;
    }
  },

  // 创建作品
  createArtwork: async (token, artworkData) => {
    try {
      const response = await customFetch('/artworks', {
        method: 'POST',
        body: JSON.stringify(artworkData),
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const error = new Error(errorData.error || 'Failed to create artwork');
        error.status = response.status;
        throw error;
      }
      return await response.json();
    } catch (error) {
      console.error('Create artwork error:', error);
      throw error;
    }
  },

  // 获取用户自己的作品
  getUserArtworks: async (token) => {
    try {
      const response = await customFetch('/artworks/user/me');
      if (!response.ok) throw new Error('Failed to fetch user artworks');
      return await response.json();
    } catch (error) {
      console.error('Get user artworks error:', error);
      throw error;
    }
  }
};