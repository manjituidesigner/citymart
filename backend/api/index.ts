import { NestFactory } from "@nestjs/core";
import { ExpressAdapter } from "@nestjs/platform-express";
import { ValidationPipe } from "@nestjs/common";
import express, { Request, Response } from "express";
import { AppModule } from "../src/app.module";

const server = express();
let isBootstrapped = false;

async function bootstrap() {
  if (!isBootstrapped) {
    const app = await NestFactory.create(AppModule, new ExpressAdapter(server), {
      logger: ["error", "warn"],
    });
    app.setGlobalPrefix("api/v1", { exclude: ["/", "health"] });
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.enableCors({ origin: "*" });
    await app.init();
    isBootstrapped = true;
  }
  return server;
}

export default async function handler(req: Request, res: Response) {
  const app = await bootstrap();
  app(req, res);
}
