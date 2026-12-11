<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useTodoStore } from './stores/todos'
import TodoItem from './components/TodoItem.vue'
import TodoForm from './components/TodoForm.vue'

const store = useTodoStore()

const todoCount = computed(() => store.todos.length)

onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <main class="container py-5">
    <div class="mx-auto" style="max-width: 700px">
      <h1 class="mb-4">Todo App</h1>
      <p>{{ todoCount }} todos</p>
    </div>

    <!-- Listen for the TodoForm's custom 'add' event and pass the emitted todo text to the store's addTodo action. -->
    <TodoForm @add="store.addTodo"/>

    <div class="mt-4">
      <p v-if="store.loading" class="text-muted" data-cy="loading">Loading...</p>

      <!-- Show a TodoItem for each todo in the store, use its unique ID as the key, and pass the todo object as prop. -->
      <TodoItem
        v-for="todo in store.todos"
        :key="todo.id"
        :todo="todo"
        />
    </div>
  </main>
</template>