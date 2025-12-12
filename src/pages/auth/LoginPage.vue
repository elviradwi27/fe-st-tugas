<template>
  <q-layout>
    <q-page-container>
      <q-page>
        <div class="row">
          <div class="fixed-center col-md-4 col-xs-12">
            <q-card class="my-card">
              <q-card-section>
                <div class="text-h5 text-primary">Login</div>
                <div class="q-mb-sm">Masukkan username dan password</div>
                <q-form @submit="onSubmit">
                  <q-input
                    v-model="username"
                    label="Masukkan Nama"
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
                    v-model="password"
                    label="Masukkan Password"
                    outlined
                    rounded
                    dense
                    type="password"
                    :rules="[
                      val => val !== '' || 'Mohon isi field ini'
                    ]"
                  > 
                    <template v-slot:prepend>
                      <q-icon name="lock" />
                    </template>
                  </q-input>
                      <q-btn 
                      color="primary" label="Login" unelevated type="submit" no-caps class="full-width" rounded/>
                      <q-btn color="primary" label="Registrasi" no-caps outline class="full-width q-mt-sm" rounded
                      :to="{name: 'RegisterPage'}"/>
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
const password = ref ('')
const q = useQuasar()
const router =useRouter()

const onSubmit = async () => {
  try {
    const res = await api.post('users/login', {
      username: username.value,
      password: password.value
    })
    console.log(res.data)
    q.notify({
      message: res.data.message,
      type:'positive'
    })
    router.push({
      name: 'dashboardAdmin'
    })
  } catch (error) {
    console.log(error)
    q.notify({
      message: error.response.data,
      type:'negative'
  })
}
}
</script>