<template>
  <div>
    <h3>Books with ISBN > 1000</h3>
    
    <!-- 排序和限制选项 -->
    <div class="sort-options">
      <div class="option-group">
        <label for="sortOrder">Sort by ISBN:</label>
        <select id="sortOrder" v-model="sortOrder" @change="fetchBooks">
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      
      <div class="option-group">
        <label for="limitCount">Limit:</label>
        <select id="limitCount" v-model="limitCount" @change="fetchBooks">
          <option value="5">5 books</option>
          <option value="10">10 books</option>
          <option value="20">20 books</option>
          <option value="">No limit</option>
        </select>
      </div>
    </div>
    
    <ul>
      <li v-for="book in books" :key="book.id" class="book-item">
        <div class="book-info" v-if="!book.editing">
          {{ book.name }} - ISBN: {{ book.isbn }}
        </div>
        <div class="book-edit" v-else>
          <input v-model="book.editName" placeholder="Book name" class="edit-input" />
          <input v-model="book.editIsbn" placeholder="ISBN" type="number" class="edit-input" />
        </div>
        <div class="book-actions">
          <button v-if="!book.editing" @click="startEdit(book)" class="update-btn">Update</button>
          <button v-if="book.editing" @click="saveEdit(book)" class="save-btn">Save</button>
          <button v-if="book.editing" @click="cancelEdit(book)" class="cancel-btn">Cancel</button>
          <button @click="deleteBook(book.id)" class="delete-btn">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import db from '../firebase/init.js';
import { collection, query, where, getDocs, doc, deleteDoc, orderBy, limit, updateDoc } from 'firebase/firestore';

export default {
  setup() {
    const books = ref([]);
    const sortOrder = ref('asc'); // 默认正序排列
    const limitCount = ref('10'); // 默认限制10条

    const fetchBooks = async () => {
      try {
        // 根据选择的排序方式和限制条件构建查询
        let q = query(
          collection(db, 'books'), 
          where('isbn', '>', 1000),
          orderBy('isbn', sortOrder.value)
        );
        
        // 如果设置了限制条件，添加limit
        if (limitCount.value) {
          q = query(
            collection(db, 'books'), 
            where('isbn', '>', 1000),
            orderBy('isbn', sortOrder.value),
            limit(parseInt(limitCount.value))
          );
        }
        
        const querySnapshot = await getDocs(q);
        const booksArray = [];
        querySnapshot.forEach((doc) => {
          booksArray.push({ 
            id: doc.id, 
            ...doc.data(),
            editing: false,
            editName: '',
            editIsbn: ''
          });
        });
        books.value = booksArray;
      } catch (error) {
        console.error('Error fetching books: ', error);
      }
    };

    const startEdit = (book) => {
      book.editing = true;
      book.editName = book.name;
      book.editIsbn = book.isbn;
    };

    const cancelEdit = (book) => {
      book.editing = false;
      book.editName = '';
      book.editIsbn = '';
    };

    const saveEdit = async (book) => {
      const newIsbn = Number(book.editIsbn);
      if (isNaN(newIsbn)) {
        alert('ISBN must be a valid number');
        return;
      }
      
      try {
        await updateDoc(doc(db, 'books', book.id), {
          name: book.editName,
          isbn: newIsbn
        });
        
        book.editing = false;
        await fetchBooks(); // 重新获取数据
        alert('Book updated successfully!');
      } catch (error) {
        console.error('Error updating book: ', error);
        alert('Error updating book!');
      }
    };

    const deleteBook = async (bookId) => {
      if (confirm('Are you sure you want to delete this book?')) {
        try {
          await deleteDoc(doc(db, 'books', bookId));
          // 重新获取图书列表以更新显示
          await fetchBooks();
          alert('Book deleted successfully!');
        } catch (error) {
          console.error('Error deleting book: ', error);
          alert('Error deleting book!');
        }
      }
    };

    onMounted(() => {
      fetchBooks();
    });

    return {
      books,
      sortOrder,
      limitCount,
      deleteBook,
      startEdit,
      cancelEdit,
      saveEdit,
      refreshBooks: fetchBooks
    };
  }
};
</script>

<style scoped>
h3 {
  text-align: center;
}

.sort-options {
  margin: 20px 0;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
}

.option-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sort-options label {
  font-weight: bold;
  color: #495057;
  white-space: nowrap;
}

.sort-options select {
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 6px;
  background-color: white;
  font-size: 14px;
  color: #495057;
  cursor: pointer;
  transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
}

.sort-options select:focus {
  border-color: #80bdff;
  outline: 0;
  box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.sort-options select:hover {
  border-color: #adb5bd;
}

.book-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  margin: 5px 0;
  background-color: #f9f9f9;
  border-radius: 5px;
  border: 1px solid #ddd;
}

.book-info {
  flex: 1;
}

.book-edit {
  flex: 1;
  display: flex;
  gap: 10px;
}

.edit-input {
  padding: 5px 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;
}

.book-actions {
  display: flex;
  gap: 5px;
}

.update-btn {
  background-color: #17a2b8;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.update-btn:hover {
  background-color: #138496;
}

.save-btn {
  background-color: #28a745;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.save-btn:hover {
  background-color: #218838;
}

.cancel-btn {
  background-color: #6c757d;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.cancel-btn:hover {
  background-color: #5a6268;
}

.delete-btn {
  background-color: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.delete-btn:hover {
  background-color: #c82333;
}

ul {
  list-style: none;
  padding: 0;
}
</style>