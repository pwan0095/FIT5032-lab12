<script setup>
import BHeader from './components/BHeader.vue'
import { onMounted, ref } from 'vue';
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from 'vue-router';

const router = useRouter();
const isLoggedIn = ref(false);
const userEmail = ref('');
const userRole = ref(''); 

let auth;
onMounted(() => {
  auth = getAuth();
  onAuthStateChanged(auth, (user) => {
    if (user) {
      isLoggedIn.value = true;
      userEmail.value = user.email;

      if (user.email === 'admin@test.com') {
        userRole.value = 'Admin';
      } else {
        userRole.value = 'Standard User';
      }
  

    } else {
      isLoggedIn.value = false;
      userEmail.value = '';
      userRole.value = ''; 
    }
  });
});

const handleSignOut = () => {
  signOut(auth).then(() => {
    console.log("User signed out.");
    console.log(auth.currentUser);
    router.push('/');
  }).catch((error) => {
    console.error("Sign out error", error);
  });
};
</script>

<template>
  <header>
    <BHeader />
  </header>

  <div v-if="isLoggedIn" class="user-status-bar">
    <span>Welcome, <strong>{{ userRole }}</strong> ({{ userEmail }})</span>
    <button @click="handleSignOut" class="logout-button">Sign Out</button>
  </div>

  <div class="container mt-5">
    <div class="row">
      <div class="col-md-10 offset-md-1">
        <main>
          <router-view></router-view>
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.user-status-bar {
  background-color: #e7f3ff;
  padding: 8px 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #cce0f5;
  color: #333;
}
.logout-button {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.9em;
}
.logout-button:hover {
  background-color: #c82333;
}
</style>