/* storage.js - LocalStorage Management */

const Storage = {
    KEY: 'portfolio_data',

    save(data) {
        localStorage.setItem(this.KEY, JSON.stringify(data));
    },

    load() {
        const data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : null;
    },

    clear() {
        localStorage.removeItem(this.KEY);
    }
};
