<template>
  <v-dialog v-model="model" height="430" max-width="480">
    <v-card class="p-10">
      <div>
        <v-tabs v-model="tabValue" color="primary" grow>
          <v-tab v-for="t in tabItems" :key="t.value" :value="t.value">
            <span class="text-base">{{ t.title }}</span>
          </v-tab>
        </v-tabs>
      </div>

      <v-tabs-window v-model="tabValue" class="pt-12 ">
        <!-- 手机登录 -->
        <v-tabs-window-item :value="MobileTabValue">
          <v-form @submit.prevent="onSubmit">
            <v-text-field
              v-model="mobile"
              density="comfortable"
              label="手机号"
              prepend-inner-icon="mdi-cellphone"
              variant="outlined"
            />
            <v-text-field
              v-model="code"
              density="comfortable"
              label="验证码"
              prepend-inner-icon="mdi-security"
              variant="outlined"
            >
              <template #append-inner>
                <v-btn color="primary" :disabled="!mobileMeta.valid" variant="text">获取验证码</v-btn>
              </template>
            </v-text-field>
            <div class="text-xs text-black/50 mb-6">登录表示您已阅读并同意<span class="text-primary px-0.5">用户协议</span>和<span class="text-primary px-0.5">隐私政策</span></div>
            <v-btn
              block
              color="primary"
              :disabled="!meta.valid"
              size="large"
              type="submit"
            >登录</v-btn>
          </v-form>
        </v-tabs-window-item>
        <!-- 扫码登录 -->
        <v-tabs-window-item :value="QRCodeValue">
          <div class="flex flex-col items-center">
            <div class="border w-40 h-40 p-3 rounded flex">
              <img class="w-full h-full" src="data:image/png;base64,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">
            </div>
            <div class="text-sm text-black/50 my-6">打开<span class="text-primary ">「微信」</span>扫码后完成登录</div>
            <div class="text-xs text-black/50 ">登录表示您已阅读并同意<span class="text-primary px-0.5">用户协议</span>和<span class="text-primary px-0.5">隐私政策</span></div>
          </div>


        </v-tabs-window-item>

      </v-tabs-window>
    </v-card>
    <!-- <v-btn
      class="absolute right-3 top-3"
      icon="mdi-close"
      variant="text"
      @click="model = false"
    /> -->
  </v-dialog>
</template>

<script lang="ts" setup>
  import type { LoginDialogContext } from '@/contexts/loginDialogContext';
  import * as yup from 'yup';
  import { useField, useForm } from 'vee-validate';

  const MobileTabValue = 'Mobile'
  const QRCodeValue = 'QRCode'
  const tabItems = [
    { title: '手机号登录', value: MobileTabValue },
    { title: '扫码登录', value: QRCodeValue },
  ]
  const tabValue = ref(MobileTabValue);

  const { handleSubmit, meta } = useForm()
  const { value: mobile, meta: mobileMeta } = useField('mobile', yup.string().nullable().test(
    value => value !== undefined && value !== null && value.length === 11
  ));
  const { value: code } = useField('code', yup.string().nullable().test(
    value => value !== undefined && value !== null && value.length === 6
  ));

  const onSubmit = handleSubmit(values => {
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

<style scoped lang="scss">
:deep(.v-btn--disabled) {
  opacity: 0.5;
}

.qrcode-elevation {
  box-shadow: 0 4px 32px 0 rgba(0, 0, 0, 0.08), 0 1px 4px 0 rgba(0, 0, 0, 0.04);
}
</style>
