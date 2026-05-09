import { getComments, createComment, editComment, deleteComment } from '../controllers/comment.controllers.js'; // This line imports the controller functions for handling comment-related operations from the comment.controllers.js file. These functions will be used to define the routes for managing comments in the application.

export function commentRoutes(app) {
    app.get('/comments', getComments); // Route to get all comments. It listens for GET requests at the /comments endpoint and calls the getComments controller function to handle the request.
    app.post('/comments', createComment); // Route to create a new comment. It listens for POST requests at the /comments endpoint and calls the createComment controller function to handle the request.
    app.put('/comments/:id', editComment); // Route to edit an existing comment. It listens for PUT requests at the /comments/:id endpoint, where :id is a placeholder for the comment's unique identifier. It calls the editComment controller function to handle the request.
    app.delete('/comments/:id', deleteComment); // Route to delete a comment. It listens for DELETE requests at the /comments/:id endpoint, where :id is a placeholder for the comment's unique identifier. It calls the deleteComment controller function to handle the request.
}

