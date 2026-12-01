import { ObjectId } from 'mongodb';
interface JWTPayload {
    id: string | ObjectId;
}
export declare const generateJWT: (payload: JWTPayload) => string;
export {};
