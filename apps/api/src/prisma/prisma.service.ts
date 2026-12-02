import { Injectable } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg'; 


@Injectable()
export class PrismaService extends PrismaClient {
    constructor() {
        const url = process.env.DATABASE_URL;
            if (!url) {                                      // ← no url? stop with an error
                throw new Error('DATABASE_URL is not set');
            }
        super({ adapter: new PrismaPg({ connectionString: url }) });
    }
}
