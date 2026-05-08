import PrismaPkg from "@prisma/client"; // the prisma client library helps us have auto completion and type definitions
import 'dotenv/config'
// Try to dynamically load a Postgres adapter (install @prisma/adapter-pg)
let adapterOption;
try {
    const adapterPkg = await import("@prisma/adapter-pg");
    // The package exports a named `PrismaPg` factory/class. Instantiate it with the connection string.
    if (adapterPkg.PrismaPg) {
        adapterOption = new adapterPkg.PrismaPg(process.env.DATABASE_URL);
    } else if (adapterPkg.default && adapterPkg.default.PrismaPg) {
        adapterOption = new adapterPkg.default.PrismaPg(process.env.DATABASE_URL);
    } else if (typeof adapterPkg.default === "function") {
        adapterOption = adapterPkg.default(process.env.DATABASE_URL);
    } else if (typeof adapterPkg === "function") {
        adapterOption = adapterPkg(process.env.DATABASE_URL);
    } else {
        adapterOption = undefined;
    }
} catch (err) {
    adapterOption = undefined;
}

const { PrismaClient } = PrismaPkg;

if (!adapterOption && !process.env.PRISMA_ACCELERATE_URL) {
    console.error(
        "Prisma adapter not found. Install it with: npm install @prisma/adapter-pg\nOR set the environment variable PRISMA_ACCELERATE_URL and provide accelerateUrl to PrismaClient."
    );
    process.exit(1);
}

const prisma = new PrismaClient({
    adapter: adapterOption,
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async () => {
    try {

        console.log(process.env.DATABASE_URL)
        await prisma.$connect(); // this is a method that allows us to connect to our database and it returns a promise that resolves when the connection is successful.
        console.log("Connected to the database successfully via prisma");
    } catch (error) {
        console.error("Error connecting to the database:", error);
        process.exit(1); // exit the process with a failure code if we can't connect to the database.
    }
};

const disconnectDB = async () => {
    try {
        await prisma.$disconnect(); // this is a method that allows us to disconnect from our database and it returns a promise that resolves when the disconnection is successful.
        console.log("Disconnected from the database successfully");
    } catch (error) {
        console.error("Error disconnecting from the database:", error);
    }
};


export {connectDB, disconnectDB };
export default prisma; // we export the prisma client instance as the default export so that we can import it in our controllers and use it to interact with our database.
