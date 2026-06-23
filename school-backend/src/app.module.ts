import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdmissionModule } from './admission/admission.module';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { Admission } from './admission/admission.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'qwerty',
      database: 'schooldb',
      entities: [Admission],
      synchronize: true,
    }),
    AdmissionModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}