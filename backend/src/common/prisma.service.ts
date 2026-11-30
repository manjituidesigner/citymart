import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    try {
      if (process.env.DATABASE_URL) {
        await this.$connect();
        this.logger.log("Prisma connected to PostgreSQL successfully.");
      } else {
        this.logger.warn("DATABASE_URL is not set. Running in offline/fallback mode.");
      }
    } catch (err: any) {
      this.logger.warn(`Prisma connection warning: ${err?.message}`);
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
    } catch {}
  }
}
