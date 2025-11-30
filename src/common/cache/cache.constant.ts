export const CACHE_PREFIX = {
    USER: "user",
    JWT: "jwt",
}

export const AUTHOR = "USER";

export const USAGE_CACHE_KEYS = {
  daily: (clientId: string) => `usage:daily:${clientId}`,
  top: 'usage:top:24h',
};

export const generateTokenKey = (key: string, type: "refresh" | "access") => {
    return `token:${type}:${key}`;
}


export const generatePagingKeyRedis = (page: number, pageSize: number) => {
    return `paging:page:${page}:pageSize:${pageSize}`;
}