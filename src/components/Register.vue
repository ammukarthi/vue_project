<template>
  <div class="auth-container">
    <Loader :visible="authStore.loading" message="Registering..." />
    
    <form @submit.prevent="handleRegister" class="auth-form">
      <h2>Register</h2>
      
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      
      <div class="form-group">
        <label for="name">Name</label>
        <input
          type="text"
          id="name"
          v-model="formData.name"
          required
          :disabled="authStore.loading"
        />
      </div>
      
      <div class="form-group">
        <label for="email">Email</label>
        <input
          type="email"
          id="email"
          v-model="formData.email"
          required
          :disabled="authStore.loading"
        />
      </div>
      
      <div class="form-group">
        <label for="password">Password</label>
        <input
          type="password"
          id="password"
          v-model="formData.password"
          required
          :disabled="authStore.loading"
          minlength="6"
        />
      </div>
      
      <div class="form-group">
        <label for="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          v-model="formData.confirmPassword"
          required
          :disabled="authStore.loading"
        />
      </div>
      
      <button type="submit" :disabled="authStore.loading || !isFormValid">
        {{ authStore.loading ? 'Registering...' : 'Register' }}
      </button>
      
      <p class="auth-link">
        Already have an account? 
        <router-link to="/login">Login here</router-link>
      </p>
    </form>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import Loader from './Loader.vue';

export default {
  name: 'Register',
  components: {
    Loader
  },
  setup() {
    const router = useRouter();
    const authStore = useAuthStore();
    const error = ref(null);
    
    const formData = ref({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: 'organizer',
      phone: '9566673188'
    });
    
    const isFormValid = computed(() => {
      return formData.value.name &&
             formData.value.email &&
             formData.value.password &&
             formData.value.password === formData.value.confirmPassword &&
             formData.value.password.length >= 6;
    });
    
    const handleRegister = async () => {
      if (formData.value.password !== formData.value.confirmPassword) {
        error.value = 'Passwords do not match';
        return;
      }
      
      try {
        const { confirmPassword, ...registerData } = formData.value;
        await authStore.register(registerData);
        router.push('/profile');
      } catch (err) {
        error.value = err.message || 'Registration failed. Please try again.';
      }
    };
    
    return {
      authStore,
      formData,
      error,
      isFormValid,
      handleRegister
    };
  }
};
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.auth-form {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.auth-form h2 {
  margin-bottom: 20px;
  text-align: center;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #666;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-group input:focus {
  outline: none;
  border-color: #3498db;
}

button {
  width: 100%;
  padding: 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

button:hover:not(:disabled) {
  background-color: #2980b9;
}

button:disabled {
  background-color: #95a5a6;
  cursor: not-allowed;
}

.error-message {
  background-color: #f8d7da;
  color: #721c24;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 15px;
  text-align: center;
}

.auth-link {
  text-align: center;
  margin-top: 15px;
  color: #666;
}

.auth-link a {
  color: #3498db;
  text-decoration: none;
}

.auth-link a:hover {
  text-decoration: underline;
}
</style>