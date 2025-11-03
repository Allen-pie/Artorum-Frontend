type Article = {
   id : number;
   title : string;
   slug : string;
   content: string;
   viewCount : number;
   likeCount : number;
   createdAt : Date;
   updatedAt : Date; 
}

export type {Article};