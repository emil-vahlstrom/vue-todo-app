<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')

const emit = defineEmits<{
    add: [text: string]
}>()

async function emitAddEvent() {
    if (!text.value.trim()) return

    // Emit the custom 'add' event with the current input text as its payload,
    // allowing the parent component to handle adding the todo.
    emit('add', text.value)

    text.value = ''
}
</script>

<template>
    <!-- Call the submit function when the form is submitted, prevent the default browser submission behavior --> 
    <!-- and use Bootstrap flexbox with spacing between the form elements. -->
    <form @submit.prevent="emitAddEvent" class="d-flex gap-2">
        <input
            v-model="text"
            class="form-control"
            placeholder="New todo"
            data-cy="todo-input"
        />
        <button type="submit"
            class="btn btn-primary"
            data-cy="add-todo"
        >
            Add
        </button>
    </form>
</template>