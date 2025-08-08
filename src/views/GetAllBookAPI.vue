<template>
  <div v-if="error" class="error-message">
    <pre>{{ error }}</pre>
  </div>

  <div v-if="allBooks.length > 0" class="api-response">
    <pre>{{ JSON.stringify(allBooks, null, 2) }}</pre>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';


const allBooks = ref([]);
const error = ref(null);

const fetchAllBooksData = async () => {
  try {
  
    const response = await fetch('/src/assets/json/authors.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const authorsData = await response.json();

  
    const flattenedBooks = authorsData.flatMap(author =>
      author.famousWorks.map(book => ({
        ...book, 
        author: author.name 
      }))
    );

   
    allBooks.value = flattenedBooks;

  } catch (err) {
   
    error.value = `Error loading or processing book data: ${err.message}`;
    console.error(error.value);
  }
};


onMounted(() => {
  fetchAllBooksData();
});
</script>

<style scoped>
.api-response {
  background-color: #f8f9fa;
  border: 1px solid #dee2e6;
  padding: 1rem;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: monospace;
}
.error-message {
  color: red;
  font-weight: bold;
  font-family: monospace;
  background-color: #fdd;
  border: 1px solid red;
  padding: 1rem;
}
</style>