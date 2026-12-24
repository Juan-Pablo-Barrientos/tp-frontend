import { BaseClass, IBaseClass } from "./baseClass";
import { Category } from "./category";
import { Province } from "./province";
import { UserVotes } from "./user_votes";

interface IPoll extends IBaseClass {
    description: string;
    polls: Poll[];
    categoryId:string;
    category: Category;
    province: Province;
    userVotes: UserVotes[];
    pollDate:string;
    pollValueArray:any[];
    poll_values:any[];
    totalVotes:number;
}

export class Poll extends BaseClass implements IPoll {
    description = "";
    categoryId="";
    polls: Poll[] = [];
    category: Category = new Category();
    province: Province = new Province();
    userVotes: UserVotes[] = [];
    pollDate="";
    pollValueArray:any[]=[];
    poll_values:any[]= [];
    totalVotes=0;
}
