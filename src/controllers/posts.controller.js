const postsModel = require("../models/posts.model");
const commentModel = require("../models/comments.model");
const { catchBlock, deleteFile, getUrl } = require("../utils/utils.helper");
const Response = require('../utils/response');
const response = new Response.init();

const create = async (req,res) =>{
    try{
       let userId = req?.user?._id;
       const { title, content } = req?.body;
        const mediaFile = req.files?.media?.[0];
        const mediaUrl = mediaFile ? '/uploads/' + mediaFile.filename : null;
       const data = {
           userId,
           title,
           content,
           media:mediaUrl
       };
        const post = new postsModel(data);
        await post.save();

        const postData = post.toObject();
        return response.send(res, 'post create successfully', { post: postData });
    }catch(error){
          return catchBlock(res,error)
    }
};
module.exports.create = create;

const update = async (req,res) => {
try{
    const userId = req?.user?._id;
    const postId = req?.params?.id;
    const {title,content} = req?.body;

    let post = await postsModel.findById(postId);
    if(!post){
        return response.notFound(res, 'Post not found');
    }
    if (String(post.userId) !== String(userId)) {
        return response.sendFail(res,"You can update only your own posts");
    }
    const mediaFile = req.files?.media?.[0];
    let mediaUrl = mediaFile ? '/uploads/' + mediaFile.filename : null;
    if(mediaUrl && post?.media){
        await deleteFile(post?.media);
    }
    post.media = mediaUrl;
    if (title) post.title = title;
    if (content) post.content = content;

    await post.save();
    post = post.toObject();
    return response.send(res, "Post updated successfully", { post: post });
}catch(error){
    return catchBlock(res,error);
}
};
module.exports.update = update;

const single = async (req,res) =>{
      try{
        const postId = req?.params?.postId;

        let post = await postsModel.findById(postId)
              .populate("userId", "name email"); 
        if (!post) {
            return response.notFound(res, "Post not found");
        }   
          post = post.toObject();
          post.media = getUrl(post.media);
          post.likesCount = post.likes.length;
          post.user = post.userId; 
          delete post.userId;
          delete post.likes;
        let comments = await commentModel.find({ post: postId })
              .sort({ createdAt: -1 })
              .populate("userId", "name email")             
              .populate("replay.userId", "name email"); 

          post.comments = comments.map(c => {
              const commentObj = c.toObject();
              commentObj.user = commentObj.userId; 
              delete commentObj.userId;
              commentObj.replay = commentObj.replay.map(r => ({
                  _id: r._id,
                  replayComment: r.replayComment,
                  user: r.userId,
                  createdAt: r.createdAt,
              }));
              return commentObj;
          });

          return response.send(res, "Post fetched successfully", post);
      }catch(error){
          return catchBlock(res, error);
      }
};
module.exports.single = single;

const removePost = async (req,res) =>{
    try{
        const userId = req?.user?._id;
        const postId = req?.params?.postId;

        const ExistingPost = await postsModel.findById(postId);
        if (!ExistingPost) {
            return response.notFound(res, "Post not found");
        }
        if (String(ExistingPost.userId) !== String(userId)) {
            return response.sendFail(res, "You can delete only your own post");
        }
        if (ExistingPost.media) {
            await deleteFile(ExistingPost.media);
        }
        await commentModel.deleteMany({ post: postId });
        await ExistingPost.deleteOne();
        return response.send(res, "Post and associated comments deleted successfully");
    }catch(error){
         return catchBlock(res, error);
    }
};
module.exports.removePost = removePost;

const list = async (req,res)=>{
   try{
       const userId = req?.user?._id;
       const page = parseInt(req.query.page) || 1;
       const limit = parseInt(req.query.limit) || 10;
       const skip = (page - 1) * limit;
       const search = req.query.search ? req.query.search.trim() : "";
       let query = {};
       if (search) {
           query.$or = [
               { title: { $regex: search, $options: "i" } },
               { content: { $regex: search, $options: "i" } }
           ];
       }
       const posts = await postsModel.find(query)
           .sort({ createdAt: -1 })
           .skip(skip)
           .limit(limit)
           .populate("userId", "name email");
       const total = await postsModel.countDocuments(query);
       const postsWithComments = [];
       for (let post of posts) {
           const postObj = post.toObject();
           postObj.media = getUrl(postObj.media);
           postObj.likesCount = postObj.likes.length;
           postObj.user = postObj.userId;
           delete postObj.userId;
           delete postObj.likes;

           const comments = await commentModel.find({ post: postObj._id })
               .sort({ createdAt: -1 })
               .populate("userId", "name email")
               .populate("replay.userId", "name email");

           postObj.comments = comments.map(c => {
               const commentObj = c.toObject();
               commentObj.likesCount = commentObj.likes ? commentObj.likes.length : 0;
               commentObj.liked = commentObj.likes ? commentObj.likes.includes(userId) : false;
               commentObj.user = commentObj.userId;
               delete commentObj.userId;

               commentObj.replay = commentObj.replay.map(r => ({
                   _id: r._id,
                   replayComment: r.replayComment,
                   user: r.userId,
                   createdAt: r.createdAt,
                   updatedAt: r.updatedAt
               }));

               return commentObj;
           });

           postsWithComments.push(postObj);
       }
       return response.send(res, "Posts fetched successfully", {
           posts: postsWithComments,
           pagination: {
               page,
               limit,
               totalPages: Math.ceil(total / limit),
               total
           }
       });   
   }catch(error){
      return catchBlock(res,error);
   }
};
module.exports.list = list;

const like = async (req, res) => {
    try {
        const userId = req?.user?._id;
        const postId = req?.params?.id;
        const post = await postsModel.findById(postId);
        if (!post) {
            return response.notFound(res, 'Post not found');
        }
        let message = "";
        if (post.likes.includes(userId)) {
            post.likes.pull(userId);
            message = "Post unlike successfully";
        } else {
            post.likes.push(userId);
            message = "Post like successfully";
        }
        await post.save();

        return response.send(res, message, {
            postId: post._id,
            likesCount: post.likes.length,
            liked: post.likes.includes(userId)
        });
    } catch (error) {
        return catchBlock(res, error);
    }
};
module.exports.like = like;


