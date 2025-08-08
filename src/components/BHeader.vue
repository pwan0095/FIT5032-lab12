<template>
  <div class="container">
    <header class="d-flex justify-content-center py-3">
      <ul class="nav nav-pills">
        <li class="nav-item">
          <router-link to="/" class="nav-link" active-class="active">Home (Week 5)</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/about" class="nav-link" active-class="active">About</router-link>
        </li>

        <li class="nav-item">
            <router-link to="/FireLogin" class="nav-link" active-class="active">Firebase Login</router-link>
        </li>
        
        <li class="nav-item">
          <router-link to="/FireRegister" class="nav-link" active-class="active">Register</router-link>
        </li>

        <li v-if="!isAuthenticated" class="nav-item">
          <router-link to="/login" class="nav-link" active-class="active">Login</router-link>
        </li>

        <li v-if="isAuthenticated" class="nav-item">
          <button @click="handleLogout" class="nav-link">Logout</button>
        </li>

        <li class="nav-item">
          <router-link to="/addbook" class="nav-link" active-class="active">Add Book</router-link>
        </li>

        <li class="nav-item">
            <router-link to="/WeatherCheck" class="nav-link" active-class="active">Get Weather</router-link>
        </li>

        <li class="nav-item">
          <router-link to="/GetAllBookAPI" class="nav-link" active-class="active">Get All Books API</router-link>
        </li>

      </ul>
    </header>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { isAuthenticated } from '../auth/auth.js';

const router = useRouter();

const handleLogout = () => {
  isAuthenticated.value = false; 
  router.push('/login'); 
};
</script>