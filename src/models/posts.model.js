const { Schema, model } = require('mongoose');

const collectionNames = require('../../config/models');

const schema = new Schema(
    {
        userId:{
            type: Schema.Types.ObjectId,
            default: null,
            ref: collectionNames?.users,
        },
        title:{
            type:String
        },
        content:{
            type:String
        },
        likes: [
            {
                type: Schema.Types.ObjectId,
                default: null,
                ref: collectionNames?.users,
            },
        ],
        media:{
            type:String
        }
    },
    { timestamps: true },
)

module.exports = model('posts', schema, collectionNames?.posts);
