import axios, { type AxiosRequestConfig } from 'axios'
import { apiBaseURL } from '@/utils/config'
import { useSnackbarStore } from '@/stores/snackbar';


const axiosInstance = axios.create({
  baseURL: apiBaseURL,
})

axiosInstance.interceptors.response.use(
  response => response,
  error => {
    const errorMessage = error.response?.data?.message || error.message

    const snackbarStore = useSnackbarStore();
    snackbarStore.showMessage(errorMessage, 'error');

    return Promise.reject(error)
  }
)

function request<T = unknown, R = unknown> (config: AxiosRequestConfig<R>): Promise<T> {
  return axiosInstance(config).then(res => res.data)
}

export default request
