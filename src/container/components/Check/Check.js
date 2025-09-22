import React, { useState, useOptimistic } from 'react';

function Check() {
  const [comments, setComments] = useState([
    { id: 1, text: 'Great post!' },
    { id: 2, text: 'Thanks for sharing.' },
  ]);

  // useOptimistic(state, updater)
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    comments,
    (currentComments, newCommentText) => [
      ...currentComments,
      {
        id: Date.now(), // temporary ID
        text: newCommentText,
        optimistic: true, // flag for UI
      },
    ]
  );

  const [newComment, setNewComment] = useState('');

  const handleAxiosRequest = async()=> {

    /* axios.post("url",{req body},header object) */
    const res = await axios.post("https://www.apiserver.com/books",{
      name: "Harry Potter",
      Volume: "2"
    },{
      "Content-Type": "application/json",
      // "Authorization": `Bearer ${}`
    })
    
  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Show the optimistic update
    addOptimisticComment(newComment);

    // 2. Simulate a delay (like an API call)
    await new Promise((res) => setTimeout(res, 1000));

    // 3. Update the real state (e.g., from server)
    setComments((prev) => [
      ...prev,
      { id: Date.now(), text: newComment }, // actual server response could be used here
    ]);

    // 4. Clear input
    setNewComment('');
  };

  return (
    <div>
      <h2>Comments</h2>
      <ul>
        {optimisticComments.map((comment) => (
          <li key={comment.id}>
            {comment.text} {comment.optimistic && <em>(sending...)</em>}
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <input
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment"
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}

export default Check;