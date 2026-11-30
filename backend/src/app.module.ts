import { Module } from "@nestjs/common";
import { LocationsModule } from "./locations/locations.module";
import { PrismaModule } from "./common/prisma.module";

@Module({
  imports: [PrismaModule, LocationsModule],
})
export class AppModule {}
