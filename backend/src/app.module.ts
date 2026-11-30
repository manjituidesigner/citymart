import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { LocationsModule } from "./locations/locations.module";
import { PrismaModule } from "./common/prisma.module";

@Module({
  imports: [PrismaModule, LocationsModule],
  controllers: [AppController],
})
export class AppModule {}
