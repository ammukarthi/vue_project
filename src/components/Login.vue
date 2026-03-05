<template>
  <div class="login-container">
    <Loader :visible="authStore.loading" message="Logging in..." />
    
    <div class="login-card">
      <div class="login-header">
        <h2>Welcome Back</h2>
        <p>Please enter your details to sign in</p>
      </div>
      
      <div v-if="error" class="error-alert">
        <span class="error-icon">⚠️</span>
        <span class="error-message">{{ error }}</span>
        <button @click="error = null" class="error-close">×</button>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="email">
            <span class="label-icon">📧</span>
            Email Address
          </label>
          <div class="input-wrapper">
            <input
              type="email"
              id="email"
              v-model="formData.email"
              placeholder="Enter your email"
              required
              :disabled="authStore.loading"
              :class="{ 'input-error': emailError }"
              @blur="validateEmail"
            />
            <span v-if="emailError" class="input-error-icon">!</span>
          </div>
          <span v-if="emailError" class="error-text">{{ emailError }}</span>
        </div>
        
        <div class="form-group">
          <label for="password">
            <span class="label-icon">🔒</span>
            Password
          </label>
          <div class="input-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              v-model="formData.password"
              placeholder="Enter your password"
              required
              :disabled="authStore.loading"
              :class="{ 'input-error': passwordError }"
              @blur="validatePassword"
            />
            <button 
              type="button" 
              class="password-toggle"
              @click="showPassword = !showPassword"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
            >
              {{ showPassword ? '👁️' : '👁️‍🗨️' }}
            </button>
          </div>
          <span v-if="passwordError" class="error-text">{{ passwordError }}</span>
        </div>
        
        <div class="form-options">
          <label class="checkbox-label">
            <input type="checkbox" v-model="rememberMe">
            <span>Remember me</span>
          </label>
          <a href="#" class="forgot-password">Forgot password?</a>
        </div>
        
        <button 
          type="submit" 
          class="login-button"
          :disabled="authStore.loading || !isFormValid"
        >
          <span v-if="!authStore.loading">Sign In</span>
          <span v-else class="button-loading">
            <span class="spinner"></span>
            Signing in...
          </span>
        </button>
      </form>
      
      <div class="social-login">
        <p class="social-text">Or continue with</p>
        <div class="social-buttons">
          <button type="button" class="social-button google" @click="socialLogin('google')">
            <img src="https://www.google.com/favicon.ico" alt="Google" class="social-icon">
            Google
          </button>
          <button type="button" class="social-button github" @click="socialLogin('github')">
            <img src="https://github.com/favicon.ico" alt="GitHub" class="social-icon">
            GitHub
          </button>
        </div>
      </div>
      
      <div class="login-footer">
        <p>
          Don't have an account? 
          <router-link to="/register" class="register-link">Sign up for free</router-link>
        </p>
      </div>
      
      <div class="demo-credentials" v-if="showDemo">
        <p class="demo-title">Demo Credentials:</p>
        <p class="demo-item">Email: demo@example.com</p>
        <p class="demo-item">Password: demo123</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import Loader from './Loader.vue';

export default {
  name: 'Login',
  components: {
    Loader
  },
  setup() {
    const router = useRouter();
    const authStore = useAuthStore();
    const error = ref(null);
    const showPassword = ref(false);
    const rememberMe = ref(false);
    const showDemo = ref(true); // Set to false in production
    
    // Form data
    const formData = ref({
      email: '',
      password: ''
    });
    
    // Validation errors
    const emailError = ref('');
    const passwordError = ref('');
    
    // Email validation
    const validateEmail = () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.value.email) {
        emailError.value = 'Email is required';
      } else if (!emailRegex.test(formData.value.email)) {
        emailError.value = 'Please enter a valid email address';
      } else {
        emailError.value = '';
      }
    };
    
    // Password validation
    const validatePassword = () => {
      if (!formData.value.password) {
        passwordError.value = 'Password is required';
      } else if (formData.value.password.length < 6) {
        passwordError.value = 'Password must be at least 6 characters';
      } else {
        passwordError.value = '';
      }
    };
    
    // Check if form is valid
    const isFormValid = computed(() => {
      return formData.value.email && 
             formData.value.password && 
             !emailError.value && 
             !passwordError.value;
    });
    
    // Handle login
    const handleLogin = async () => {
      // Validate all fields
      validateEmail();
      validatePassword();
      
      if (!isFormValid.value) return;
      
      try {
        await authStore.login(formData.value);
        
        // Handle remember me
        if (rememberMe.value) {
          localStorage.setItem('rememberedEmail', formData.value.email);
        } else {
          localStorage.removeItem('rememberedEmail');
        }
        
        router.push('/profile');
      } catch (err) {
        error.value = err.message || 'Invalid email or password. Please try again.';
      }
    };
    
    // Social login
    const socialLogin = (provider) => {
      // Implement social login logic
      console.log(`Logging in with ${provider}`);
      // Redirect to OAuth provider
    };
    
    // Check for remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      formData.value.email = rememberedEmail;
      rememberMe.value = true;
    }
    
    return {
      authStore,
      formData,
      error,
      showPassword,
      rememberMe,
      showDemo,
      emailError,
      passwordError,
      isFormValid,
      validateEmail,
      validatePassword,
      handleLogin,
      socialLogin
    };
  }
};
</script>

<style scoped>
.login-container {
  min-height: calc(100vh - 80px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
  padding: 40px;
  animation: slideUp 0.5s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 10px;
}

.login-header p {
  color: #666;
  font-size: 0.95rem;
}

/* Error Alert */
.error-alert {
  background-color: #fee;
  border-left: 4px solid #f44336;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
  animation: shake 0.5s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.error-icon {
  font-size: 1.2rem;
}

.error-message {
  flex: 1;
  color: #d32f2f;
  font-size: 0.9rem;
}

.error-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  color: #999;
  cursor: pointer;
  padding: 0 5px;
}

.error-close:hover {
  color: #666;
}

/* Form */
.login-form {
  margin-bottom: 25px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555;
  font-size: 0.95rem;
  font-weight: 500;
  margin-bottom: 8px;
}

.label-icon {
  font-size: 1.1rem;
}

.input-wrapper {
  position: relative;
}

input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

input:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
}

input.input-error {
  border-color: #f44336;
  background: #fff8f8;
}

input:disabled {
  background: #f0f0f0;
  cursor: not-allowed;
}

.input-error-icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #f44336;
  font-weight: bold;
  font-size: 1.2rem;
}

.error-text {
  display: block;
  color: #f44336;
  font-size: 0.85rem;
  margin-top: 5px;
}

/* Password Toggle */
.password-toggle {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 5px;
  color: #666;
  transition: color 0.3s;
}

.password-toggle:hover {
  color: #333;
}

/* Form Options */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #555;
  font-size: 0.95rem;
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.forgot-password {
  color: #667eea;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: #764ba2;
  text-decoration: underline;
}

/* Login Button */
.login-button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.button-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Social Login */
.social-login {
  margin-bottom: 25px;
}

.social-text {
  text-align: center;
  color: #999;
  font-size: 0.9rem;
  margin-bottom: 15px;
  position: relative;
}

.social-text::before,
.social-text::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: #e0e0e0;
}

.social-text::before {
  left: 0;
}

.social-text::after {
  right: 0;
}

.social-buttons {
  display: flex;
  gap: 15px;
}

.social-button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  background: white;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.social-button.google:hover {
  border-color: #DB4437;
  background: #fff1f0;
}

.social-button.github:hover {
  border-color: #333;
  background: #f5f5f5;
}

.social-icon {
  width: 20px;
  height: 20px;
  border-radius: 4px;
}

/* Footer */
.login-footer {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

.login-footer p {
  color: #666;
  font-size: 0.95rem;
}

.register-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.register-link:hover {
  color: #764ba2;
  text-decoration: underline;
}

/* Demo Credentials */
.demo-credentials {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 10px;
  border-left: 4px solid #667eea;
}

.demo-title {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  font-size: 0.95rem;
}

.demo-item {
  color: #666;
  font-size: 0.9rem;
  font-family: monospace;
  margin: 5px 0;
}

/* Responsive */
@media (max-width: 480px) {
  .login-card {
    padding: 30px 20px;
  }
  
  .login-header h2 {
    font-size: 1.75rem;
  }
  
  .social-buttons {
    flex-direction: column;
  }
  
  .form-options {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .login-card {
    background: #2d2d2d;
  }
  
  .login-header h2 {
    color: #fff;
  }
  
  .login-header p {
    color: #ccc;
  }
  
  .form-group label {
    color: #ddd;
  }
  
  input {
    background: #3d3d3d;
    border-color: #4d4d4d;
    color: #fff;
  }
  
  input:focus {
    background: #3d3d3d;
  }
  
  .checkbox-label {
    color: #ddd;
  }
  
  .login-footer p {
    color: #ccc;
  }
  
  .demo-credentials {
    background: #3d3d3d;
  }
  
  .demo-title {
    color: #fff;
  }
  
  .demo-item {
    color: #ccc;
  }
}
</style>