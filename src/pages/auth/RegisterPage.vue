<template>
  <q-layout>
    <q-page-container>
      <q-page>
        <div class="row">
          <div class="fixed-center col-md-4 col-xs-12">
            <q-card class="my-card">
              <q-card-section>
                <div class="text-h5 text-primary">Registrasi</div>
                <div class="q-mb-sm">Daftarkan akun anda sekarang</div>
                <q-form @submit="onSubmit"> 
                  <q-input
                    v-model="username"
                    label="Masukkan Username"
                    outlined
                    rounded
                    dense
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                  >
                    <template v-slot:prepend>
                      <q-icon name="person" />
                      </template>
                  </q-input>
                  <q-input
                    v-model="namaLengkap"
                    label="Masukkan namaLengkap"
                    outlined
                    rounded
                    dense
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                  >
                   <template v-slot:prepend>
                      <q-icon name="person" />
                      </template>
                </q-input>
                  <q-input
                    v-model="email"
                    label="Masukkan email"
                    outlined
                    rounded
                    dense
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                  ></q-input>
                  <q-input
                    v-model="noTelp"
                    label="Masukkan noTelp"
                    outlined
                    rounded
                    dense
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                  ></q-input>
                  <q-input
                    v-model="Password"
                    label="Masukkan Password"
                    outlined
                    rounded
                    dense
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                    >
                     <template v-slot:prepend>
                      <q-icon name="lock" />
                      </template>
                  </q-input>
                      <q-btn 
                      color="primary" label="Registrasi" unelevated no-caps type= "submit" class="full-width" rounded/>
                      <q-btn color="primary" label="Login" no-caps outline class="full-width q-mt-sm" rounded
                       :to="{name: 'LoginPage'}"/>
                </q-form>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
<script setup>

import { useQuasar } from 'quasar';
import { api } from 'src/boot/axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const username = ref ('')
const Password = ref ('')
const namaLengkap = ref('')
const email = ref('')
const noTelp= ref('')
const q = useQuasar()
const router = useRouter()

const onSubmit = async ()  => {
    try{
     const res = await api.post('users/register',{
        username: username.value,
        password: Password.value,
        nama: namaLengkap.value,
        noTelp: noTelp.value,
        email: email.value
      })
     q.notify({
      type: 'positive',
      message: res.data.message
     })
      router.push({
        name: 'LoginPage'
      })
    } catch (error) {
      q.notify({
        type: 'negative',
        message: error.response.data
      })
     
    }
}
</script>