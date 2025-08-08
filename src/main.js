import { createApp } from 'vue';
import App from './App.vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import PrimeVue from 'primevue/config';
import Aura from '@primevue/themes/aura';
import router from './router';
import { initializeApp } from "firebase/app"; 

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});

app.use(router);

const firebaseConfig = {
  apiKey: "AIzaSyDjuFiCBOSluDBGxePMWl4SIqbF5niDijk",
  authDomain: "fit5032-lab7-penghui-wang.firebaseapp.com",
  projectId: "fit5032-lab7-penghui-wang",
  storageBucket: "fit5032-lab7-penghui-wang.appspot.com",
  messagingSenderId: "504676350126",
  appId: "1:504676350126:web:f1085b01fa9ea5ebde153f"
};
initializeApp(firebaseConfig);

app.mount('#app');