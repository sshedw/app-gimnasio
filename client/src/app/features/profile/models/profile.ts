export interface ProfileInterface {
    _id?: string;
    name: string;
    email: string;
    height?: number;
    weight?: number;
    age?: number;
    avatar?: string;
    password?: string,
    gender?:string,
    createdAt?: Date;
    updatedAt?: Date;
}