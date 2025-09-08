import myqsl from 'serverless-mysql';
import { envs } from '@/config/envs';

export const conn = myqsl({
        config: {
            host: envs.DB_HOST,
            database: envs.DB_DATABASE,
            user: envs.DB_USER,
            password: envs.DB_PASSWORD,
            port: envs.DB_PORT
        }
    });