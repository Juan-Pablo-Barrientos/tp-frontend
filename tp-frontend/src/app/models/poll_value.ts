import { BaseClass, IBaseClass } from "./baseClass";
import { Poll } from "./poll";
import { UserVotes } from "./user_votes";

interface IPollValue extends IBaseClass {
    description: string;
    Poll: Poll;
    UserVotes: UserVotes[];
    votesByUsers:number;
}

export class PollValue extends BaseClass implements IPollValue {
    description = "";
    Poll: Poll = new Poll();
    UserVotes: UserVotes[] = [];
    votesByUsers=0;
}
