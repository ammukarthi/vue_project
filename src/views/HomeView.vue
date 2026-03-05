<template>
  <div class="home-container">
    <div class="hero-section">
      <h1>Welcome to Auth App</h1>
      <p class="subtitle">A complete authentication solution with Vue.js</p>
      
      <div v-if="!authStore.isAuthenticated" class="cta-buttons">
        <router-link to="/register" class="btn btn-primary">Get Started</router-link>
        <router-link to="/login" class="btn btn-secondary">Login</router-link>
      </div>
      
      <div v-else class="welcome-message">
        <p>Welcome back, <strong>{{ authStore.user?.name }}</strong>!</p>
        <router-link to="/profile" class="btn btn-primary">Go to Profile</router-link>
      </div>
    </div>

    <div class="features-section">
      <h2>Features</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🔐</div>
          <h3>Secure Authentication</h3>
          <p>JWT-based authentication with protected routes and token management</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">👤</div>
          <h3>User Profile</h3>
          <p>View and edit your profile information with ease</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>Dynamic Endpoints</h3>
          <p>Flexible API service with dynamic endpoint handling</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">🔄</div>
          <h3>Loading States</h3>
          <p>Beautiful loader components for all async operations</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">📱</div>
          <h3>Responsive Design</h3>
          <p>Works perfectly on desktop, tablet, and mobile devices</p>
        </div>
        
        <div class="feature-card">
          <div class="feature-icon">🛡️</div>
          <h3>Route Protection</h3>
          <p>Automatic redirects for authenticated and guest users</p>
        </div>
      </div>
    </div>

    <div class="stats-section" v-if="stats">
      <h2>Platform Statistics</h2>
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">{{ stats.users }}</div>
          <div class="stat-label">Active Users</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats.sessions }}</div>
          <div class="stat-label">Active Sessions</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ stats.requests }}</div>
          <div class="stat-label">API Requests</div>
        </div>
      </div>
    </div>

    <div class="testimonials-section">
      <h2>What Our Users Say</h2>
      <div class="testimonials-grid">
        <div class="testimonial-card">
          <p class="testimonial-text">"The authentication system is rock solid and easy to implement. Highly recommended!"</p>
          <div class="testimonial-author">
            <strong>John Doe</strong>
            <span>Software Developer</span>
          </div>
        </div>
        
        <div class="testimonial-card">
          <p class="testimonial-text">"Great documentation and clean code. Saved me hours of development time."</p>
          <div class="testimonial-author">
            <strong>Jane Smith</strong>
            <span>Product Manager</span>
          </div>
        </div>
        
        <div class="testimonial-card">
          <p class="testimonial-text">"The loader components and error handling are top-notch. Very professional."</p>
          <div class="testimonial-author">
            <strong>Mike Johnson</strong>
            <span>Startup Founder</span>
          </div>
        </div>
      </div>
    </div>

    <div class="cta-section">
      <h2>Ready to Get Started?</h2>
      <p>Join thousands of users who trust our authentication system</p>
      <router-link v-if="!authStore.isAuthenticated" to="/register" class="btn btn-primary btn-large">
        Create Free Account
      </router-link>
      <router-link v-else to="/profile" class="btn btn-primary btn-large">
        Go to Dashboard
      </router-link>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';

export default {
  name: 'HomeView',
  setup() {
    const authStore = useAuthStore();
    const stats = ref(null);
    const loading = ref(false);

    const fetchStats = async () => {
      if (authStore.isAuthenticated) {
        loading.value = true;
        try {
          // Example of dynamic endpoint usage
          const response = await api.get('/stats');
          stats.value = response;
        } catch (error) {
          console.error('Failed to fetch stats:', error);
          // Fallback stats for demo
          stats.value = {
            users: 1234,
            sessions: 567,
            requests: 89012
          };
        } finally {
          loading.value = false;
        }
      } else {
        // Demo stats for non-authenticated users
        stats.value = {
          users: 1234,
          sessions: 567,
          requests: 89012
        };
      }
    };

    onMounted(() => {
      fetchStats();
    });

    return {
      authStore,
      stats,
      loading
    };
  }
};
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

/* Hero Section */
.hero-section {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  color: white;
  margin-bottom: 60px;
}

.hero-section h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.subtitle {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.welcome-message {
  font-size: 1.2rem;
}

.welcome-message p {
  margin-bottom: 20px;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 12px 30px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary {
  background-color: white;
  color: #667eea;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background-color: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background-color: white;
  color: #667eea;
}

.btn-large {
  padding: 15px 40px;
  font-size: 1.1rem;
}

/* Features Section */
.features-section {
  margin-bottom: 60px;
}

.features-section h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.feature-card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: #333;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
}

/* Stats Section */
.stats-section {
  margin-bottom: 60px;
  padding: 40px;
  background: #f8f9fa;
  border-radius: 10px;
}

.stats-section h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
}

.stat-card {
  text-align: center;
  padding: 20px;
}

.stat-value {
  font-size: 3rem;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 1.1rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Testimonials Section */
.testimonials-section {
  margin-bottom: 60px;
}

.testimonials-section h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.testimonial-card {
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.testimonial-text {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #555;
  margin-bottom: 20px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  flex-direction: column;
}

.testimonial-author strong {
  color: #333;
  font-size: 1.1rem;
}

.testimonial-author span {
  color: #999;
  font-size: 0.9rem;
}

/* CTA Section */
.cta-section {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 10px;
  color: white;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin-bottom: 20px;
}

.cta-section p {
  font-size: 1.2rem;
  margin-bottom: 30px;
  opacity: 0.9;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2rem;
  }
  
  .subtitle {
    font-size: 1rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 300px;
    text-align: center;
  }
  
  .features-section h2,
  .stats-section h2,
  .testimonials-section h2,
  .cta-section h2 {
    font-size: 2rem;
  }
  
  .stat-value {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .hero-section {
    padding: 40px 15px;
  }
  
  .feature-card,
  .testimonial-card {
    padding: 20px;
  }
}
</style>