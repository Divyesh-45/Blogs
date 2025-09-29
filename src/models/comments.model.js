const { Schema, model } = require('mongoose');

const collectionNames = require('../../config/models');


const schema = new Schema(
    {
         post:{
            type: Schema.Types.ObjectId,
            default: null,
            ref: collectionNames?.posts,
         },
         userId:{
             type: Schema.Types.ObjectId,
             default: null,
             ref: collectionNames?.users,
         },
         comment:{
            type:String
         },
         replay: [
             {
                 userId: {
                     type: Schema.Types.ObjectId,
                     default: null,
                     ref: collectionNames?.users,
                 },
                 replayComment: {
                     type: String
                 }
             }
         ]
    },
    { timestamps: true },
);

module.exports = model('comments', schema, collectionNames?.comments);
