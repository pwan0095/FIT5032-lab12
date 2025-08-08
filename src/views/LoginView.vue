<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label for="username" class="form-label">Username</label>
        <input type="text" class="form-control" id="username" v-model="username">
      </div>
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input type="password" class="form-control" id="password" v-model="password">
      </div>
      <button type="submit" class="btn btn-primary">Login</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { isAuthenticated } from '../auth/auth.js'; 

const username = ref('');
const password = ref('');
const router = useRouter(); 

const handleLogin = () => {

  if (username.value === 'user' && password.value === 'password') {
    isAuthenticated.value = true; 
    router.push('/about'); 
  } else {
    alert('Invalid username or password');
    isAuthenticated.value = false;
  }
};
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: auto;
  padding: 2rem;
  border: 1px solid #ccc;
  border-radius: 10px;
  margin-top: 2rem;
}
</style>