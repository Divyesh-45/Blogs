const { catchBlock } = require("../utils/utils.helper");
const Response = require('../utils/response');
const response = new Response.init();
const commentModel = require("../models/comments.model");
const postsModel = require("../models/posts.model");
const usersModel = require("../models/users.model");

const addItem = async (req,res)=>{
    try{
      const userId = req?.user?._id;
      const postId = req?.params?.postId;
      const {comment} = req?.body;
      const post = await postsModel.findById(postId);
      if(!post){
          return response.notFound(res, 'Post not found');
      }
        let newComment = new commentModel({
            post: postId,
            userId,
            comment
        });
        await newComment.save();
        newComment = newComment.toObject();
        return response.send(res, "Comment added successfully", {
            comment: newComment
        });
    }catch(error){
        return catchBlock(res,error);
    }
};
module.exports.addItem = addItem;

const editItem = async (req,res) =>{
   try{
       const userId = req?.user?._id;          
       const commentId = req?.params?.commentId;
       const { comment } = req?.body;
       let ExistingComment = await commentModel.findById(commentId);
       if (!ExistingComment){
           return response.notFound(res,"Comment not found");
       }
       if (String(ExistingComment.userId) !== String(userId)) {
           return response.sendFail(res,"You can edit only your own comment");
       }
       ExistingComment.comment = comment;
       await ExistingComment.save();
       ExistingComment = ExistingComment.toObject();

       return response.send(res, "Comment updated successfully", {
           comment: ExistingComment
       });
   }catch(error){
      return catchBlock(res, error);
   }
};
module.exports.editItem = editItem;

const list = async (req,res) =>{
   try{
       const postId = req?.query?.postId;
       const page = parseInt(req?.query?.page) || 1;
       const limit = parseInt(req?.query?.limit) || 10;
       const skip = (page - 1) * limit;
       const search = req?.query?.search ? req?.query?.search.trim() : "";
       let query = { post: postId };
       if (search) {
           query.comment = { $regex: search, $options: "i" }; 
       }
       const comments = await commentModel.find(query)
           .sort({ createdAt: -1 }) 
           .skip(skip)
           .limit(limit)
           .populate("userId", "name email") 
           .populate("replay.userId", "name email");

       const total = await commentModel.countDocuments(query);

       return response.send(res, "Comments fetched successfully", {
           comments,
           pagination: {
               page,
               limit,
               totalPages: Math.ceil(total / limit),
               total,
           },
       });

   }catch(error){
      return catchBlock(res, error);
   }
};
module.exports.list = list;

const removeItem = async (req,res) =>{
    try{
        const userId = req?.user?._id;
        const commentId = req?.params?.commentId;

        const ExistingComment = await commentModel.findById(commentId);
        if (!ExistingComment) {
            return response.notFound(res, "Comment not found");
        }  
        // Check if the user is the owner
        if (String(ExistingComment.userId) !== String(userId)) {
            return response.sendFail(res, "You can delete only your own comment");
        }
        await ExistingComment.deleteOne();
        return response.send(res, "Comment deleted successfully");
    }catch(error){
        return catchBlock(res,error);
    }
};
module.exports.removeItem = removeItem;

const single = async (req,res) =>{
 try{
    const commentId = req?.params?.commentId;
    let ExistingComment = await commentModel.findById(commentId)
         .populate("userId", "name email")
         .populate("replay.userId", "name email");

     if (!ExistingComment) {
         return response.notFound(res, "Comment not found");
     }
     ExistingComment = ExistingComment.toObject();
     return response.send(res, "Comment fetched successfully", { comment: ExistingComment });
 }catch(error){
     return catchBlock(res, error);
 }
};
module.exports.single = single;

const addReply = async (req,res)=>{
    try{
        const userId = req?.user?._id;
        const commentId = req?.params?.commentId;
        const { replayComment } = req.body;

        let comment = await commentModel.findById(commentId);
        if(!comment){
             return res.notFound(res, "Comment not found");
        }
        comment.replay.push({ userId, replayComment });
        await comment.save();
        comment = comment.toObject();
        return response.send(res, "Reply added successfully", { comment: comment });
    }catch(error){
         return catchBlock(res,error);
    }
};
module.exports.addReply = addReply;

const editReplayItem = async (req,res)=>{
    try{
        const userId = req?.user?._id;
        const commentId = req?.params?.commentId;
        const replyId = req?.params?.replyId;
        const { replayComment } = req.body;
        
        let ExistingComment = await commentModel.findById(commentId);
        if (!ExistingComment){
            return response.notFound(res, "Comment not found");
        }
        const reply = ExistingComment.replay.find(r =>
            r._id.toString() === replyId && r.userId.toString() === userId.toString()
        );
        if (!reply) {
            return response.sendFail(res, "You are not allowed to edit this reply or reply not found");
        }
        reply.replayComment = replayComment;
        reply.updatedAt = new Date();

        await ExistingComment.save();
        return response.send(res, "Reply updated successfully", { reply });
    }catch(error){
         return catchBlock(res,error);
    }
};
module.exports.editReplayItem = editReplayItem;

const removeReplayItem = async (req,res)=>{
   try{
       const userId = req?.user?._id;
       const commentId = req?.params?.commentId;
       const replyId = req?.params?.replyId;

       let ExistingComment = await commentModel.findById(commentId);
       if (!ExistingComment) {
           return response.notFound(res, "Comment not found");
       }
       const replyIndex = ExistingComment.replay.findIndex(r =>
           r._id.toString() === replyId && r.userId.toString() === userId.toString()
       );

       if (replyIndex === -1) {
           return response.sendFail(res, "You are not allowed to delete this reply or reply not found");
       }
       
       ExistingComment.replay.splice(replyIndex, 1);
       await ExistingComment.save();

       return response.send(res, "Reply removed successfully");
   }catch(error){
      return catchBlock(res, error);
   } 
};
module.exports.removeReplayItem = removeReplayItem;