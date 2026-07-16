<template>
  <Layout>
    <div class="flex items-end justify-between mb-6 sm:mb-8">
      <div>
        <h1 class="font-display text-3xl sm:text-4xl font-semibold text-ink">Daftar Pengguna</h1>
        <p class="text-muted text-sm mt-1.5">
          {{ users.length }} entri tercatat
        </p>
      </div>
      <router-link to="/add" class="btn-primary hidden sm:inline-flex">
        + Tambah User
      </router-link>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="space-y-2">
      <div
        v-for="i in 4"
        :key="i"
        class="h-14 bg-ledger border border-rule rounded-sm animate-pulse"
      ></div>
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="border border-clay/40 bg-clay/5 rounded-sm p-6 text-center"
    >
      <p class="text-clay-dark font-medium">Gagal memuat data pengguna.</p>
      <p class="text-muted text-sm mt-1">{{ error }}</p>
      <button @click="fetchUsers" class="btn-ghost mt-4">Coba lagi</button>
    </div>

    <!-- Empty -->
    <div
      v-else-if="users.length === 0"
      class="border border-dashed border-rule rounded-sm p-12 text-center"
    >
      <p class="font-display text-xl text-ink">Belum ada pengguna</p>
      <p class="text-muted text-sm mt-1.5">
        Entri yang kamu tambahkan akan muncul di sini.
      </p>
      <router-link to="/add" class="btn-primary mt-5 inline-flex">
        + Tambah User
      </router-link>
    </div>

    <!-- Desktop -->
    <div
      v-else
      class="hidden sm:block border border-rule rounded-sm overflow-hidden bg-ledger"
    >
      <table class="w-full text-left">
        <thead>
          <tr class="border-b border-rule bg-ink/[0.03]">
            <th class="w-12 py-3 pl-5 font-mono text-[11px] uppercase tracking-wider text-muted">
              No
            </th>
            <th class="py-3 pl-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              Nama
            </th>
            <th class="py-3 pl-2 font-mono text-[11px] uppercase tracking-wider text-muted">
              Email
            </th>
            <th class="w-32 py-3 pl-2 pr-5 font-mono text-[11px] uppercase tracking-wider text-muted text-right">
              Aksi
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(user, index) in users"
            :key="user.id"
            class="border-b border-rule last:border-b-0 hover:bg-ink/[0.02] transition-colors"
          >
            <td class="py-3.5 pl-5">
              <span class="font-mono text-xs text-muted">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
            </td>

            <td class="py-3.5 pl-2">
              <div class="flex items-center gap-3">
                <span
                  class="w-1 self-stretch rounded-full shrink-0"
                  :style="{ backgroundColor: tabColor(user.name) }"
                ></span>

                <img
                  v-if="user.avatar"
                  :src="user.avatar"
                  alt=""
                  class="w-8 h-8 rounded-full object-cover border border-rule"
                  @error="$event.target.style.display='none'"
                />

                <span class="font-medium text-ink">
                  {{ user.name || '(tanpa nama)' }}
                </span>
              </div>
            </td>

            <td class="py-3.5 pl-2">
              <span class="font-mono text-sm text-muted">
                {{ user.email || '—' }}
              </span>
            </td>

            <td class="py-3.5 pl-2 pr-5 text-right">
              <button
                @click="editUser(user.id)"
                class="font-mono text-xs uppercase tracking-wide text-blue-600 hover:text-blue-800 mr-3"
              >
                Edit
              </button>

              <button
                @click="deleteUser(user.id)"
                :disabled="deletingId === user.id"
                class="font-mono text-xs uppercase tracking-wide text-clay hover:text-clay-dark disabled:opacity-40"
              >
                {{ deletingId === user.id ? 'Menghapus…' : 'Hapus' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile -->
    <div
      v-if="!loading && !error && users.length > 0"
      class="sm:hidden space-y-2.5"
    >
      <div
        v-for="(user, index) in users"
        :key="user.id"
        class="border border-rule bg-ledger rounded-sm p-4 flex items-center gap-3"
      >
        <span
          class="w-1 self-stretch rounded-full shrink-0"
          :style="{ backgroundColor: tabColor(user.name) }"
        ></span>

        <img
          v-if="user.avatar"
          :src="user.avatar"
          alt=""
          class="w-10 h-10 rounded-full object-cover border border-rule shrink-0"
          @error="$event.target.style.display='none'"
        />

        <div class="min-w-0 flex-1">
          <p class="font-medium text-ink truncate">
            {{ user.name || '(tanpa nama)' }}
          </p>

          <p class="font-mono text-xs text-muted truncate">
            {{ user.email || '—' }}
          </p>
        </div>

        <div class="flex flex-col gap-2">
          <button
            @click="editUser(user.id)"
            class="font-mono text-[11px] uppercase tracking-wide text-blue-600 hover:text-blue-800"
          >
            Edit
          </button>

          <button
            @click="deleteUser(user.id)"
            :disabled="deletingId === user.id"
            class="font-mono text-[11px] uppercase tracking-wide text-clay hover:text-clay-dark disabled:opacity-40"
          >
            {{ deletingId === user.id ? 'Menghapus…' : 'Hapus' }}
          </button>
        </div>
      </div>
    </div>

    <router-link
      to="/add"
      class="sm:hidden fixed bottom-5 right-5 w-14 h-14 rounded-full bg-signal text-white text-2xl flex items-center justify-center shadow-lg shadow-ink/20"
    >
      +
    </router-link>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Layout from '../components/Layout.vue'
import { API_URL } from '../config'

const router = useRouter()

const users = ref([])
const loading = ref(true)
const error = ref('')
const deletingId = ref(null)

const TAB_COLORS = ['#2F5D8A', '#B85C3E', '#5B7553', '#8A6D2F']

const tabColor = (name = '') => {
  const code = name.charCodeAt(0) || 0
  return TAB_COLORS[code % TAB_COLORS.length]
}

const fetchUsers = async () => {
  loading.value = true
  error.value = ''

  try {
    const res = await fetch(API_URL)

    if (!res.ok) throw new Error(`Status ${res.status}`)

    users.value = await res.json()
  } catch (err) {
    error.value = err.message || 'Terjadi kesalahan jaringan.'
  } finally {
    loading.value = false
  }
}

const editUser = (id) => {
  router.push(`/edit/${id}`)
}

const deleteUser = async (id) => {
  if (!confirm('Yakin ingin menghapus user ini?')) return

  deletingId.value = id

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })

    if (!res.ok) throw new Error(`Status ${res.status}`)

    users.value = users.value.filter((u) => u.id !== id)
  } catch (err) {
    alert('Gagal menghapus pengguna: ' + err.message)
  } finally {
    deletingId.value = null
  }
}

onMounted(fetchUsers)
</script>