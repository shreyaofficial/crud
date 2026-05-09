import moongoose from 'mongoose';

// Define the schema for comments. Each comment will have a username and the comment text. You can also add a reference to the user who made the comment if you want to link it to the User model.
const commentSchema = new moongoose.Schema({
    
    username: String , 
    comment: { 
        type: String, 
        required: true,
        //min: 3,
        //max: 10,
        //unique:true
    
    },

    // author: {
    //     type: moongoose.Schema.Types.ObjectId,
    //     ref: 'User', //This should match the name of the model you want to reference used in moongoose.model('User', userSchema);
    //     required: true
    // },
});

//This will create a collection named "Comments" in MongoDB, and the documents in this collection will follow the structure defined in commentSchema.
const Comments = moongoose.model('Comments', commentSchema); 

export default Comments; // Export the model so it can be used in other parts of the application, such as in controllers to create, read, update, or delete comments.