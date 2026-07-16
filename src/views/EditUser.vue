<template>
  <Layout>
    <div class="max-w-lg">
      <h1 class="font-display text-3xl sm:text-4xl font-semibold text-ink">
        Edit User
      </h1>

      <p class="text-muted text-sm mt-1.5 mb-7">
        Ubah informasi pengguna, kemudian klik Update untuk menyimpan perubahan.
      </p>

      <form @submit.prevent="updateUser" class="space-y-5">
        <div>
          <label class="field-label" for="name">Nama</label>
          <input
            id="name"
            v-model.trim="form.name"
            type="text"
            class="field-input"
            placeholder="Nama lengkap"
            required
          />
        </div>

        <div>
          <label class="field-label" for="email">Email</label>
          <input
            id="email"
            v-model.trim="form.email"
            type="email"
            class="field-input"
            placeholder="nama@contoh.com"
            required
          />
        </div>

        <div>
          <label class="field-label" for="avatar">Avatar (URL)</label>
          <input
            id="avatar"
            v-model.trim="form.avatar"
            type="text"
            class="field-input"
            placeholder="https://..."
          />
        </div>

        <!-- Preview -->
        <div
          v-if="form.name || form.avatar"
          class="flex items-center gap-3 border border-rule bg-ledger rounded-sm p-3.5"
        >
          <img
            v-if="form.avatar"
            :src="form.avatar"
            alt=""
            class="w-10 h-10 rounded-full object-cover border border-rule shrink-0"
            @error="$event.target.style.display='none'"
          />

          <div
            v-else
            class="w-10 h-10 rounded-full bg-ink/5 border border-rule shrink-0"
          ></div>

          <div class="min-w-0">
            <p class="text-sm font-medium text-ink truncate">
              {{ form.name || 'Pratinjau nama' }}
            </p>

            <p class="font-mono text-xs text-muted truncate">
              {{ form.email || 'pratinjau@email.com' }}
            </p>
          </div>
        </div>

        <p
          v-if="error"
          class="text-sm text-clay-dark bg-clay/5 border border-clay/40 rounded-sm px-3.5 py-2.5"
        >
          {{ error }}
        </p>

        <div class="flex items-center gap-3 pt-1">
          <button
            type="submit"
            class="btn-primary"
            :disabled="loading"
          >
            {{ loading ? 'Mengupdate…' : 'Update' }}
          </button>

          <router-link to="/" class="btn-ghost">
            Batal
          </router-link>
        </div>
      </form>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Layout from '../components/Layout.vue'
import { API_URL } from '../config'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const error = ref('')

const form = ref({
  name: '',
  email: '',
  avatar: ''
})

onMounted(async () => {
  try {
    const res = await fetch(`${API_URL}/${route.params.id}`)
    if (!res.ok) throw new Error(`Status ${res.status}`)

    form.value = await res.json()
  } catch (err) {
    error.value = 'Gagal mengambil data: ' + err.message
  }
})

const updateUser = async () => {
  loading.value = true
  error.value = ''

  try {
    const res = await fetch(`${API_URL}/${route.params.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(form.value)
    })

    if (!res.ok) throw new Error(`Status ${res.status}`)

    router.push('/')
  } catch (err) {
    error.value = 'Gagal mengupdate pengguna: ' + err.message
  } finally {
    loading.value = false
  }
}
</script>