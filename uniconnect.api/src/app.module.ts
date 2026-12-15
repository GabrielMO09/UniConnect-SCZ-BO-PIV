import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IdentityModule } from './identity/identity.module';
import { IntegrationModule } from './integration/integration.module';
import { AuditModule } from './audit/audit.module';

@Module({
  imports: [IdentityModule, IntegrationModule, AuditModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
