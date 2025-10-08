import axios from "axios";
import { Modal, notification } from "element-plus";

const apiBaseURL = "";

const service = axios.create({
  baseURL: apiBaseURL,
  timeout: 3000,
});

const err = (error) => {
  if (error.response) {
    let data = error.response.data;
    // const token = Vue.ls.get(ACCESS_TOKEN);
    // todo: get storage token
    // const token =
    switch (error.response.status) {
      case 403:
        notification.error({
          message: "系统提示",
          description: "拒绝访问",
          duration: 4,
        });
        break;
      case 500:
        if (token && data === "loginOut") {
          Modal.error({
            title: "登录已过期",
            content: "很抱歉，登录已过期，请重新登录",
            okText: "重新登录",
            mask: false,
            onOk: () => {
              // todo: remove Storages token
              //   Vue.ls.remove(ACCESS_TOKEN);
              window.location.reload();
            },
          });
        }
        break;
      case 404:
        notification.error({
          message: "系统提示",
          description: "很抱歉，资源未找到!",
          duration: 4,
        });
        break;
      case 504:
        notification.error({ message: "系统提示", description: "网络超时" });
        break;
      case 401:
        notification.error({
          message: "系统提示",
          description: "未授权，请重新登录",
          duration: 4,
        });
        // todo: logout
        if (token) {
          //   store.dispatch("Logout").then(() => {
          //     setTimeout(() => {
          //       window.location.reload();
          //     }, 1500);
          //   });
        }
        break;
      default:
        notification.error({
          message: "系统提示",
          description: data.message,
          duration: 4,
        });
        break;
    }
  }
  return Promise.reject(error);
};

service.interceptors.request.use(
  (config) => {
    // todo: get storage token
    const token = "123";
    // const token = Vue.ls.get(ACCESS_TOKEN);
    if (token) {
      config.headers["X-Access-Token"] = token; // 让每个请求携带自定义 token 请根据实际情况自行修改
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

service.interceptors.response.use((response) => {
  return response.data;
}, err);

export default service;
