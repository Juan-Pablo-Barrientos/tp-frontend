import { BaseClass, IBaseClass } from "./baseClass";
import { Category } from "./category";
import { Province } from "./province";
import { User } from "./user";

interface IPost extends IBaseClass {
    title: string,
    body: string,
    requiresSubscription: boolean,
    path_img: string,
    clicks: number,
    postDate: Date,
    destroyTime: Date,
    categoryId: number,
    provinceId: number,
    userId: number,
    province: Province,
    category : Category,
    user : User,
}

export class Post extends BaseClass implements IPost {
    title = "";
    body = "";
    requiresSubscription = false;
    path_img = "";
    clicks = 0;
    postDate: Date = new Date();
    destroyTime: Date = new Date();
    categoryId = 0;
    provinceId = 0;
    userId = 0;
    province: Province = new Province();
    category: Category = new Category();
    user: User = new User();
}