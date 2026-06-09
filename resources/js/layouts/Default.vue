<template>
     <div v-if="success" class="fixed z-999 top-10 end-10 px-5 py-2 bg-primary rounded-lg">
            {{ success }}
        </div>

        <div v-if="error" class="fixed z-999 top-10 end-10 px-5 py-2 bg-destructive rounded-lg">
            {{ error }}
        </div>
    <NavbarComponent />
    <ChatsComponent v-if="page.props.auth.user && page.props.auth.chats.length > 0" />
    
    <slot  />
</template>
<script setup>
import NavbarComponent from "@/components/NavbarComponent.vue";
import { usePage } from "@inertiajs/vue3";
import { ref, watch } from "vue";
import ChatsComponent from "../components/ChatsComponent.vue";

const page = usePage();
const success = ref(null);
const error = ref(null);

watch(
  () => page.props.session,
  (session) => {
    success.value = session?.success || null;
    error.value = session?.error || null;

    if (success.value || error.value) {
        setTimeout(() => {
            success.value = null;
            error.value = null;
        }, 3000); // 3 seconds
    }
  },
  { immediate: true }
);


</script>
<style scoped>
    
</style>
