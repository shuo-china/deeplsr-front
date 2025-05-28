<template>
  <v-dialog v-model="model" height="440" max-width="480">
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
            <div class="border w-40 h-40 rounded flex">
              <iframe
                allowTransparency="true"
                class="w-full h-full"
                frameBorder="0"
                sandbox="allow-scripts allow-top-navigation allow-same-origin"
                scrolling="no"
                :src="codeSrc"
              />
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
  import { wechat } from '@/utils/config'

  const MobileTabValue = 'Mobile'
  const QRCodeValue = 'QRCode'
  const tabItems = [
    { title: '扫码登录', value: QRCodeValue },
    { title: '手机号登录', value: MobileTabValue },
  ]
  const tabValue = ref(QRCodeValue);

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

  const codeSrc = computed(() => {
    if (model.value) {
      return 'https://open.weixin.qq.com/connect/qrconnect?appid=' +
        wechat.appid +
        '&redirect_uri=' +
        encodeURIComponent(wechat.redirectUri) +
        '&response_type=code&scope=snsapi_login&stylelite=1&fast_login=0'
    } else {
      return ''
    }
  })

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

:deep(.qlogin_mod .web_qrcode_switch_wrp) {
  margin-top: 100px;
}
</style>
