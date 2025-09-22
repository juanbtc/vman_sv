import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuarioModule } from './usuario/usuario.module';
import { ConfigModule, ConfigService } from '@nestjs/config';

//import { config } from 'process';

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true, // disponible en todo el proyecto
		}),
		TypeOrmModule.forRootAsync({
			imports: [ConfigModule],
      		inject: [ConfigService],
			useFactory: (config: ConfigService) => ({
				type: 'mariadb',   // aquí usamos mariadb
				host: config.get<string>('DB_HOST'),
				port: config.get<number>('DB_PORT'),
				username: config.get<string>('DB_USER'),
				password: config.get<string>('DB_PASS'),
				database: config.get<string>('DB_NAME'),
				//autoLoadEntities: true, // carga automáticamente las entidades
				entities: [__dirname + '/**/*.entity{.ts,.js}'],
				synchronize: false,      // ⚠️ solo en desarrollo
			}),
		}),
		UsuarioModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
