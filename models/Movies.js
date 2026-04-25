const movies = [
    {
        _id: "demo-movie-1",
        id: "demo-movie-1",
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop",
        price: 299,
        release_date: "2010-07-16",
        director: "Christopher Nolan"
    },
    {
        _id: "demo-movie-2",
        id: "demo-movie-2",
        title: "The Matrix",
        description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=600&auto=format&fit=crop",
        price: 199,
        release_date: "1999-03-31",
        director: "The Wachowskis"
    }
];

export default {
    create: async (data) => {
        data._id = "movie-" + Date.now();
        data.id = data._id;
        movies.push(data);
        return data;
    },
    find: async () => [...movies],
    findById: async (id) => movies.find(m => m.id === id || m._id === id),
    findByIdAndUpdate: async (id, updated) => {
        const index = movies.findIndex(m => m.id === id || m._id === id);
        if (index !== -1) {
            movies[index] = { ...movies[index], ...updated, _id: id, id: id };
            return movies[index];
        }
        return null;
    },
    findByIdAndDelete: async (id) => {
        const index = movies.findIndex(m => m.id === id || m._id === id);
        if (index !== -1) {
            movies.splice(index, 1);
        }
    }
};
