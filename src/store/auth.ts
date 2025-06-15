import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: ""
  }),
  actions: {
    login(data: { user: any; token: string }) {
      this.user = data.user;
      this.token = data.token;
    },
    logout() {
      this.user = null;
      this.token = "";
    }
  }
});