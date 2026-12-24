import { BaseClass, IBaseClass } from "./baseClass";
import { UserVotes } from "./user_votes";

export interface IUser extends IBaseClass {
    name: string,
    surname: string,
    username : string,
    password : string,
    role: string,
    phoneNumber: number,
    subscribed: boolean,
    bio: string,
    email: string,
    jwt: string,
    UserVotes: UserVotes[],
    path_img:string;
}

export class User extends BaseClass implements IUser {
    name = "";
    surname = "";
    username  = "";
    password  = "";
    role = "";
    phoneNumber = 0;
    subscribed = false;
    bio = "";
    email = "";
    jwt = "";
    path_img="";
    UserVotes: UserVotes[] = [];
}
