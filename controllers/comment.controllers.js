import Comments from '../models/comment.model.js'; // This line imports the Comments model from the comment.model.js file. The Comments model is a Mongoose model that represents the structure of the comments collection in the MongoDB database. It allows us to perform CRUD operations on the comments collection using Mongoose's built-in methods.

// Controller function to get all comments. It retrieves all comment documents from the database and returns them in the response.
export async function getComments(req, res) {
    try {
        let allComments = await Comments.find(); // This will fetch all documents from the Comments collection in MongoDB. It returns a promise, so we await it to get the actual data. find() without any arguments will return all documents in the collection.
        return res.status(200).json(allComments); //returns the list of comments in JSON format with a 200 OK status code.
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function createComment
(req, res) {
    try {

        ////SyntaxError: Unexpected strict mode reserved word error is because of the use of "let" in the line below. In strict mode, "let" is a reserved keyword and cannot be used as a variable name. To fix this error, you can change "let" to "const" or simply remove it if you don't need to reassign the variables later in the code.
        const { username, comment } = req.body; // Extract the username and comment from the request body. This assumes that the incoming request has a JSON body with these fields.

        
        

        let newComment = await Comments.create({ username, comment }); // This creates a new document in the Comments collection with the provided username and comment. It returns a promise, so we await it to get the created comment document.

        return res.status(201).json({
            message: "Comment created successfully",
            comment: newComment // Return the newly created comment in the response.
        })
    } catch (error) {   
        return res.status(500).json({
            message: error.message
        });
    }
}

export async function editComment(req, res) {
    try {
        let { id } = req.params; // Extract the comment ID from the request parameters. This assumes that the route is defined to include an ID parameter (e.g., /comments/:id).

        let { comment } = req.body; // Extract the new comment text from the request body.

        let editedComment = await Comments.findByIdAndUpdate(id, { comment }, { new: true }); // This finds the comment by its ID and updates the comment text. The { new: true } option tells Mongoose to return the updated document.

        res.status(200).json({
            message: "Comment edited successfully",
            comment: editedComment // Return the updated comment in the response.
        });     
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }  
}

export async function deleteComment(req, res) {
    try {
        let { id } = req.params; // Extract the comment ID from the request parameters.
        await Comments.findByIdAndDelete(id); // This finds the comment by its ID and deletes it from the database.

        res.status(200).json({
            message: "Comment deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}