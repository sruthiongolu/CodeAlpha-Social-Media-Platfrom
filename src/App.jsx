import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [postText, setPostText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [posts, setPosts] = useState([]);

  const login = () => {
    if (username.trim() !== "") {
      setLoggedIn(true);
    }
  };

  const addPost = () => {
    if (postText.trim() === "") return;

    const newPost = {
      id: Date.now(),
      user: username,
      content: postText,
      image: imageUrl,
      likes: 0,
      comments: [],
      commentInput: "",
    };

    setPosts([newPost, ...posts]);
    setPostText("");
    setImageUrl("");
  };

  const likePost = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? { ...post, likes: post.likes + 1 }
          : post
      )
    );
  };

  const updateCommentInput = (id, value) => {
    setPosts(
      posts.map((post) =>
        post.id === id
          ? { ...post, commentInput: value }
          : post
      )
    );
  };

  const addComment = (id) => {
    setPosts(
      posts.map((post) => {
        if (
          post.id === id &&
          post.commentInput.trim() !== ""
        ) {
          return {
            ...post,
            comments: [
              ...post.comments,
              post.commentInput,
            ],
            commentInput: "",
          };
        }
        return post;
      })
    );
  };

  if (!loggedIn) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f4f7fc",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            textAlign: "center",
          }}
        >
          <h1>Mini Social Media Platform</h1>

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              padding: "10px",
              width: "250px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

          <br />
          <br />

          <button
            onClick={login}
            style={{
              backgroundColor: "#2563EB",
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "auto",
        backgroundColor: "#f4f7fc",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center" }}>
        Mini Social Media Platform
      </h1>

      <div
        style={{
          backgroundColor: "#4F46E5",
          color: "white",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        👤 Welcome, {username}
      </div>

      <textarea
        rows="4"
        placeholder="What's on your mind?"
        value={postText}
        onChange={(e) => setPostText(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Paste Image URL (Optional)"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      />

      <br />
      <br />

      <button
        onClick={addPost}
        style={{
          backgroundColor: "#2563EB",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Create Post
      </button>

      <hr />

      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            backgroundColor: "white",
            padding: "20px",
            marginBottom: "20px",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3>👤 {post.user}</h3>

          <p>{post.content}</p>

          {post.image && (
            <img
              src={post.image}
              alt="Post"
              style={{
                width: "100%",
                maxHeight: "350px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
          )}

          <button
            onClick={() => likePost(post.id)}
            style={{
              backgroundColor: "#EF4444",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            ❤️ Like ({post.likes})
          </button>

          <hr />

          <h4>Comments</h4>

          {post.comments.map((comment, index) => (
            <p key={index}>💬 {comment}</p>
          ))}

          <input
            type="text"
            placeholder="Write a comment"
            value={post.commentInput}
            onChange={(e) =>
              updateCommentInput(
                post.id,
                e.target.value
              )
            }
            style={{
              padding: "8px",
              width: "70%",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginRight: "10px",
            }}
          />

          <button
            onClick={() => addComment(post.id)}
            style={{
              backgroundColor: "#10B981",
              color: "white",
              border: "none",
              padding: "8px 15px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Add Comment
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;