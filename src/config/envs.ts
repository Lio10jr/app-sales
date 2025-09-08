import { get } from 'env-var';

interface IEnvVar {
    NODE_ENV: string;
    DB_HOST: string;
    DB_DATABASE: string;
    DB_USER: string;
    DB_PASSWORD: string;
    DB_PORT: number;
}

export const envs: IEnvVar = {
    NODE_ENV: get('NODE_ENV').required().asString(),
    DB_PORT: get('DB_PORT').required().asPortNumber(),
    DB_HOST: get('DB_HOST').required().asString(),
    DB_DATABASE: get('DB_DATABASE').required().asString(),
    DB_USER: get('DB_USER').required().asString(),
    DB_PASSWORD: get('DB_PASSWORD').required().asString(),
}