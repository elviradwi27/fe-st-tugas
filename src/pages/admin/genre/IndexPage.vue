<template>
  <q-page padding>
    <q-table
      flat
      bordered
      title="Data Genre"
      :rows="rows"
      :columns="columns"
      row-key="idGenre"
    >
      <template v-slot:top-right>
        <q-btn 
          color="primary" 
          label="Tambah" 
          icon="add"
          unelevated
          no-caps
          @click="bukaTambah()"
        />
      </template>

      <template v-slot:body="props">
        <q-tr :props="props">
          <!-- Tambahkan kolom ID Genre di sini -->
          <q-td key="idGenre" :props="props">
            {{ props.row.idGenre }}
          </q-td>
          <q-td key="namaGenre" :props="props">
            {{ props.row.namaGenre }}
          </q-td>
          <q-td key="aksi" :props="props">
            <q-btn color="warning" label="Edit" icon="movie_edit" class="q-mr-sm" @click="bukaEdit(props.row)" />
            <q-btn color="negative" label="Hapus" icon="delete" @click="hapusGenre(props.row.idGenre)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>

    <!-- DIALOG TAMBAH/EDIT GENRE -->
    <q-dialog v-model="dialog">
      <q-card style="width: 700px; max-width: 80vw;">
        <q-card-section>
          <div class="text-h6">
            {{ editMode ? 'Edit Genre' : 'Tambah Genre' }}
          </div>
        </q-card-section>

        <q-card-section>
          <q-form @submit.prevent="simpanGenre">
            <q-input
              v-model="namaGenre"
              label="Nama Genre"
              outlined
              dense
              required
            />
          </q-form>
        </q-card-section>

        <q-card-actions align="right" class="bg-white text-teal">
          <q-btn flat label="Simpan" color="primary" @click="simpanGenre" />
          <q-btn flat label="Batal" v-close-popup @click="resetForm" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from 'src/boot/axios'

const rows = ref([])
const dialog = ref(false)
const namaGenre = ref('')
const editMode = ref(false)
const editId = ref(null)

// Tambahkan kolom ID Genre di sini
const columns = [
  { name: 'idGenre', label: 'ID Genre', field: 'idGenre', align: 'left' },
  { name: 'namaGenre', label: 'Nama Genre', field: 'namaGenre', align: 'center' },
  { name: 'aksi', label: 'Aksi', field: 'aksi', align: 'center' },
];

onMounted(() => getdata())

const getdata = async () => {
  try {
    const res = await api.get('genre/all')
    rows.value = res.data.data
  } catch (error) {
    console.error('Gagal ambil data:', error)
  }
};

const resetForm = () => {
  namaGenre.value = ''
  editMode.value = false
  editId.value = null
};

const bukaTambah = () => {
  resetForm()
  dialog.value = true
};

const bukaEdit = (row) => {
  namaGenre.value = row.namaGenre
  editId.value = row.idGenre
  editMode.value = true
  dialog.value = true
};

const simpanGenre = async () => {
  try {
    if (editMode.value) {
      // Mode edit
      await api.put(`genre/update/${editId.value}`, {
        namaGenre: namaGenre.value,
      });
    } else {
      // Tambah baru
      await api.post('genre/create', {
        namaGenre: namaGenre.value,
      });
    }
    dialog.value = false
    resetForm()
    getdata()
  } catch (error) {
    console.error('Gagal simpan genre:', error)
  }
};

const hapusGenre = async (id) => {
  if (confirm('Yakin ingin menghapus genre ini?')) {
    try {
      await api.delete(`genre/delete/${id}`)
      getdata()
    } catch (error) {
      console.error('Gagal hapus genre:', error)
    }
  }
};
</script>