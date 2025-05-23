<template>
  <v-dialog v-model="model" max-width="480">
    <v-card class="p-10 bg-[#f5f5f5]">
      <v-btn
        class="absolute right-3 top-3"
        density="compact"
        icon="mdi-close"
        variant="text"
        @click="model = false"
      />
      <div class="mb-6 text-center text-2xl font-bold">
        登录标题
      </div>

      <v-card class="p-8" elevation="3">
        <v-form @submit.prevent="onSubmit">
          <v-text-field
            v-model="mobile"
            class="mb-4"
            clearable
            :error-messages="mobileErrorMessage"
            label="手机号"
          />
          <v-text-field
            v-model="code"
            class="mb-4"
            clearable
            :error-messages="codeErrorMessage"
            label="验证码"
          />
          <v-btn
            block
            class="mb-4"
            color="primary"
            size="large"
            type="submit"
          >登录</v-btn>
        </v-form>
      </v-card>
    </v-card>

  </v-dialog>
</template>

<script lang="ts" setup>
  import type { LoginDialogContext } from '@/contexts/loginDialogContext';
  import * as yup from 'yup';
  import { useField, useForm } from 'vee-validate';

  const { handleSubmit } = useForm()
  const { value: mobile, errorMessage: mobileErrorMessage } = useField('mobile', yup.string().test(
    'isMobile',
    '请输入正确的手机号码',
    value => value !== undefined && value.length === 11
  ));
  const { value: code, errorMessage: codeErrorMessage } = useField('code', yup.string().test(
    'isCode',
    '请输入正确的验证码',
    value => value !== undefined && value.length === 6
  ));

  const onSubmit = handleSubmit(values=>{
    console.log(values)
  })

  // if (!form.value) return
  // loading.value = true

  // setTimeout(() => (loading.value = false), 2000)

  const model = ref(false);

  const open = () => {
    model.value = true
  }

  const close = () => {
    model.value = false
  }

  defineExpose<LoginDialogContext>({
    open,
    close,
  });
</script>
