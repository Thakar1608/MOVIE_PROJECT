const users = [];

export default {
    findOne: async (query) => {
        if (query.username) {
            return users.find(u => u.username === query.username);
        }
        return null;
    },
    create: async (data) => {
        data._id = "user-" + Date.now();
        users.push(data);
        return data;
    }
};