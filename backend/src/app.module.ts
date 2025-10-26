import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './users/users.module';
import { PostModule } from './posts/posts.module';
import { CommentModule } from './comments/commetns.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { LikeGateWayCommetns } from './wsSocketFolder/comments.socket.events';
import { LikeGateWayPosts } from './wsSocketFolder/post.socket.events';
import { UserGateWay } from './wsSocketFolder/user.soket.event';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true
  }),
    ServeStaticModule.forRoot(
    {
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads'
    },
    {
      rootPath: join(process.cwd(), 'profileImage'),
      serveRoot: '/profileImage'
    }
  ),
    TypeOrmModule.forRoot({
      type:'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: true
    }),
    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('SECRET'),
        signOptions: {expiresIn: config.get<string>('JWT_EXPIRES_IN')}
      })
    }),
     UserModule, AuthModule, PostModule, CommentModule
  ],
  controllers: [],
  providers: [LikeGateWayCommetns, LikeGateWayPosts, UserGateWay],
})
export class AppModule {}