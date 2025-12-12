<template>
  <q-page padding>
    <q-table
      flat
      bordered
      title="Data Movie"
      :rows="rows"
      :columns="columns"
      row-key="idMovie"
    >
      <template v-slot:top-right>
        <q-btn
          label="Tambah"
          icon="movie"
          color="primary"
          unelevated
          no-caps
          @click="bukaTambah()"
        />
      </template>

      <template v-slot:body="props">
        <q-tr :props="props">
          <q-td key="judul" :props="props">{{ props.row.judul }}</q-td>
          <q-td key="genre" :props="props">{{ props.row.genre }}</q-td>
          <q-td key="tahun" :props="props">{{ props.row.tahun }}</q-td>
          <q-td key="rating" :props="props">{{ props.row.rating }}</q-td>
          <q-td key="harga" :props="props">Rp {{ props.row.harga.toLocaleString() }}</q-td>
          <q-td key="aksi" :props="props">
            <q-btn color="warning" label="Edit" icon="movie_edit" class="q-mr-sm" @click="bukaEdit(props.row)" />
            <q-btn color="negative" label="Hapus" icon="delete" @click="hapusMovie(props.row.idMovie)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>

    <!-- Dialog Form -->
    <q-dialog v-model="dialog">
      <q-card style="width: 600px; max-width: 90vw">
        <q-card-section>
          <div class="text-h6">{{ editMode ? 'Edit Movie' : 'Tambah Movie' }}</div>
        </q-card-section>

        <q-card-section>
          <q-form @submit.prevent="simpanMovie">
            <q-input 
              v-model="form.judul" 
              label="Judul" 
              outlined 
              dense 
              class="q-mb-sm" 
              required 
            />
            
            <!-- Input angka langsung untuk genre -->
            <q-input 
              v-model.number="form.idGenre" 
              label="Genre ID" 
              type="number" 
              min="1"
              outlined 
              dense 
              class="q-mb-sm" 
              required 
            />
            
            <q-input 
              v-model.number="form.tahun" 
              label="Tahun" 
              type="number" 
              outlined 
              dense 
              class="q-mb-sm" 
              min="1900"
              max="2100"
              required 
            />
            
            <q-input 
              v-model.number="form.rating" 
              label="Rating" 
              type="number" 
              step="0.1" 
              min="0"
              max="10"
              outlined 
              dense 
              class="q-mb-sm" 
              required 
            />
            
            <q-input 
              v-model.number="form.harga" 
              label="Harga" 
              type="number" 
              min="0"
              outlined 
              dense 
              required 
            />
          </q-form>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Simpan" color="primary" @click="simpanMovie" />
          <q-btn flat label="Batal" v-close-popup @click="resetForm" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { api } from 'src/boot/axios';
import { useQuasar } from 'quasar';

const $q = useQuasar();
const rows = ref([]);
const dialog = ref(false);
const editMode = ref(false);
const editId = ref(null);

const form = ref({
  judul: '',
  Genre: null, // Sekarang langsung ID angka
  tahun: '',
  rating: '',
  harga: ''
});

const columns = [
  { name: 'judul', label: 'Judul', field: 'judul', align: 'left' },
  { name: 'genre', label: 'Genre ID', field: 'genre', align: 'left' },
  { name: 'tahun', label: 'Tahun', field: 'tahun', align: 'left' },
  { name: 'rating', label: 'Rating', field: 'rating', align: 'left' },
  { name: 'harga', label: 'Harga', field: 'harga', align: 'left' },
  { name: 'aksi', label: 'Aksi', field: 'aksi', align: 'center' }
];

const getdata = async () => {
  try {
    const res = await api.get('movie/all');
    rows.value = res.data.data;
  } catch (error) {
    console.error('Gagal mengambil data movie:', error);
    $q.notify({ type: 'negative', message: 'Gagal memuat data movie' });
  }
};

onMounted(() => {
  getdata();
});

const resetForm = () => {
  form.value = {
    judul: '',
    genre: null,
    tahun: '',
    rating: '',
    harga: ''
  };
  editMode.value = false;
  editId.value = null;
};

const bukaTambah = () => {
  resetForm();
  dialog.value = true;
};

const bukaEdit = (row) => {
  form.value = {
    judul: row.judul,
    genre: row.genre,
    tahun: row.tahun,
    rating: row.rating,
    harga: row.harga
  };
  editId.value = row.idMovie;
  editMode.value = true;
  dialog.value = true;
};

const simpanMovie = async () => {
  try {
    if (editMode.value) {
      await api.put(`movie/update/${editId.value}`, form.value);
      $q.notify({ type: 'positive', message: 'Movie berhasil diupdate' });
    } else {
      await api.post('movie/create', form.value);
      $q.notify({ type: 'positive', message: 'Movie berhasil ditambahkan' });
    }
    dialog.value = false;
    resetForm();
    await getdata();
  } catch (err) {
    console.error('Gagal simpan movie:', err);
    $q.notify({ type: 'negative', message: 'Gagal menyimpan movie' });
  }
};

const hapusMovie = async (id) => {
  if (confirm('Yakin ingin menghapus movie ini?')) {
    try {
      await api.delete(`movie/delete/${id}`);
      await getdata(); // Tunggu sampai data diperbarui
      $q.notify({ type: 'positive', message: 'Movie berhasil dihapus' });
    } catch (error) {
      console.error('Gagal hapus movie:', error);
      $q.notify({ type: 'negative', message: 'Gagal menghapus movie' });
    }
  }
};
</script>