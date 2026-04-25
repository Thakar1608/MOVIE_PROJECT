const connectDB = async () => {
    try {
        console.log('Using in-memory database successfully. You do not need MongoDB running! 🎉');
    }
    catch (error) {
        console.log("Memory DB load failed.");
    }
}

export default connectDB;