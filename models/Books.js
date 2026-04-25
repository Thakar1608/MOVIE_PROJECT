const books = [
    {
        _id: "demo-book-1",
        id: "demo-book-1",
        title: "The Great Gatsby",
        description: "A beautifully written tale of the Jazz Age, wealth, and tragedy.",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
        price: 299,
        publish_date: "1925-04-10",
        author: "F. Scott Fitzgerald"
    },
    {
        _id: "demo-book-2",
        id: "demo-book-2",
        title: "To Kill a Mockingbird",
        description: "A gripping, heart-wrenching, and wholly remarkable tale of coming-of-age.",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=600&auto=format&fit=crop",
        price: 399,
        publish_date: "1960-07-11",
        author: "Harper Lee"
    }
];

export default {
    create: async (data) => {
        data._id = "book-" + Date.now();
        data.id = data._id;
        books.push(data);
        return data;
    },
    find: async () => [...books],
    findById: async (id) => books.find(b => b.id === id || b._id === id),
    findByIdAndUpdate: async (id, updated) => {
        const index = books.findIndex(b => b.id === id || b._id === id);
        if (index !== -1) {
            books[index] = { ...books[index], ...updated, _id: id, id: id };
            return books[index];
        }
        return null;
    },
    findByIdAndDelete: async (id) => {
        const index = books.findIndex(b => b.id === id || b._id === id);
        if (index !== -1) {
            books.splice(index, 1);
        }
    }
};