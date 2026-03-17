import "reflect-metadata";
import { DataSource } from "typeorm";
import { Customer } from "./entities/Customer";

export const AppDataSource = new DataSource({
    type: "mongodb",
    url: process.env.DATABASE_URL || "mongodb://root:minhasenha@localhost:27017/teste-compose?authSource=admin",
    synchronize: true,
    logging: true,
    entities: [Customer],
});

AppDataSource.initialize()
    .then(() => console.log("TypeORM conectado ao MongoDB no Docker!"))
    .catch((error) => console.log(" Erro na conexão: ", error));