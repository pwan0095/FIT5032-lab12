<template>
  <div> 
    <h2 class="text-center">W5. Library Registration Form</h2>
    <p class="text-center text-muted">Let's build some more advanced features into our form.</p>
    
    <form @submit.prevent="submitForm" class="mt-4" novalidate>
      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="username" class="form-label">Username</label>
          <input type="text" class="form-control" id="username" 
                  v-model="formData.username"
                  @blur="validateName(true)" 
                  @input="validateName(false)">
          <div v-if="errors.username" class="text-danger mt-1">{{ errors.username }}</div>
        </div>
        <div class="col-md-6 mb-3">
          <label for="gender" class="form-label">Gender</label>
          <select class="form-select" id="gender" 
                  v-model="formData.gender"
                  @change="validateGender(true)"
                  @blur="validateGender(true)">
            <option value="" disabled>Please select a gender...</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
          <div v-if="errors.gender" class="text-danger mt-1">{{ errors.gender }}</div>
        </div>
      </div>

      <div class="row">
        <div class="col-md-6 mb-3">
          <label for="password" class="form-label">Password</label>
          <input type="password" class="form-control" id="password" 
                  v-model="formData.password"
                  @blur="validatePassword(true)" 
                  @input="validatePassword(false)">
          <div v-if="errors.password" class="text-danger mt-1">{{ errors.password }}</div>
        </div>
        <div class="col-md-6 mb-3">
          <label for="confirmPassword" class="form-label">Confirm password</label>
          <input type="password" class="form-control" id="confirmPassword"
                  v-model="formData.passwordConfirmation"
                  @blur="() => validateConfirmPassword(true)">
          <div v-if="errors.passwordConfirmation" class="text-danger mt-1">{{ errors.passwordConfirmation }}</div>
        </div>
      </div>

      <div class="form-check mb-3">
        <input type="checkbox" class="form-check-input" id="isAustralian" v-model="formData.isAustralian">
        <label class="form-check-label" for="isAustralian">Australian Resident?</label>
      </div>

      <div class="mb-3">
        <label for="reason" class="form-label">Reason for joining</label>
        <textarea class="form-control" id="reason" rows="3" 
                  v-model="formData.reason"
                  @blur="validateReason(true)" 
                  @input="checkReasonForFriend"></textarea>
        <div v-if="errors.reason" class="text-danger mt-1">{{ errors.reason }}</div>
        <div v-if="successMessages.reason" class="text-success mt-1">{{ successMessages.reason }}</div>
      </div>

      <div class="mb-3">
        <label for="suburb" class="form-label">Suburb</label>
        <input type="text" class="form-control" id="suburb" v-bind:value="formData.suburb" />
      </div>

      <div class="text-center">
        <button type="submit" class="btn btn-primary me-2">Submit</button>
        <button type="button" class="btn btn-secondary" @click="clearForm">Clear</button>
      </div>
    </form>

    <div class="row mt-5" v-if="submittedCards.length > 0">
        <DataTable :value="submittedCards" tableStyle="min-width: 50rem" paginator :rows="5">
            <Column field="username" header="Username" sortable></Column>
            <Column field="password" header="Password"></Column>
            <Column field="isAustralian" header="Australian Resident" sortable>
                <template #body="slotProps">
                    {{ slotProps.data.isAustralian ? 'Yes' : 'No' }}
                </template>
            </Column>
            <Column field="gender" header="Gender" sortable></Column>
            <Column field="reason" header="Reason"></Column>
        </DataTable>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';

const formData = ref({
  username: '',
  password: '',
  passwordConfirmation: '',
  isAustralian: false,
  reason: '',
  gender: '',
  suburb: 'Clayton'
});

const errors = ref({
  username: null,
  password: null,
  passwordConfirmation: null,
  reason: null,
  gender: null,
});

const successMessages = ref({
  reason: null
});

const submittedCards = ref([]);

const validateName = (blur) => {
  if (formData.value.username.length < 3) {
    if (blur) errors.value.username = "Name must be at least 3 characters";
  } else {
    errors.value.username = null;
  }
};

const validatePassword = (blur) => {
  if (blur) {
    const password = formData.value.password;
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    if (password.length < minLength) {
      errors.value.password = `Password must be at least ${minLength} characters long.`;
    } else if (!hasUppercase) {
      errors.value.password = "Password must contain at least one uppercase letter.";
    } else if (!hasLowercase) {
      errors.value.password = "Password must contain at least one lowercase letter.";
    } else if (!hasNumber) {
      errors.value.password = "Password must contain at least one number.";
    } else if (!hasSpecialChar) {
      errors.value.password = "Password must contain at least one special character.";
    } else {
      errors.value.password = null;
    }
  }
};

const validateConfirmPassword = (blur) => {
  if (blur) {
    if (formData.value.password !== formData.value.passwordConfirmation) {
      errors.value.passwordConfirmation = 'Passwords do not match.';
    } else {
      errors.value.passwordConfirmation = null;
    }
  }
};

const validateReason = (blur) => {
  if (blur) {
    if (!formData.value.reason) {
      errors.value.reason = 'Reason for joining is required.';
    } else if (formData.value.reason.length < 10) {
      errors.value.reason = 'Reason must be at least 10 characters long.';
    } else {
      errors.value.reason = null;
    }
  }
};

const validateGender = (blur) => {
  if (blur && !formData.value.gender) {
    errors.value.gender = 'Gender is required.';
  } else {
    errors.value.gender = null;
  }
};

const submitForm = () => {
  validateName(true);
  validatePassword(true);
  validateConfirmPassword(true);
  validateReason(true);
  validateGender(true);

  if (!errors.value.username && !errors.value.password && !errors.value.passwordConfirmation && !errors.value.reason && !errors.value.gender) {
    submittedCards.value.push({ ...formData.value });
    clearForm();
  }
};

const checkReasonForFriend = () => {
  if (formData.value.reason.toLowerCase().includes('friend')) {
    successMessages.value.reason = 'Great to have a friend';
  } else {
    successMessages.value.reason = null;
  }
};

const clearForm = () => {
  formData.value = {
    username: '',
    password: '',
    passwordConfirmation: '',
    isAustralian: false,
    reason: '',
    gender: '',
    suburb: 'Clayton' // Keep initial value for suburb
  };
  errors.value = {
    username: null,
    password: null,
    passwordConfirmation: null,
    reason: null,
    gender: null,
  };
  successMessages.value.reason = null;
};
</script>

<style scoped>
   .text-danger {
       font-size: 0.875em;
   }
   .text-success {
      font-size: 0.875em;
   }
</style>