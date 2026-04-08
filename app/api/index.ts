import express from 'express';
import cors from 'cors';
import middleware from './middleware';

const app = express();
app.use(cors());
app.use(express.json());
//Public API
app.post('/api/login', (req, res) => {
  if(req.body.username === 'admin@gmail.com' && req.body.password === 'password'){
    res.json({
      errorCode: "00",
      errorMessage: 'Login successful',
      data: {
        accessToken: 'fake-jwt-token',
        refreshToken: 'fake-refresh-token',
        user: {
          id: 1,
          username: 'admin@gmail.com',
          email: 'admin@gmail.com',
          name: 'Admin User'
        }
      }
    });
  }
  else{
    res.status(401).json({ 
      errorCode: '01',
      errorMessage: 'Invalid username or password',
      data: {
        message: 'Invalid credentials'
      }
     });
  }
});

app.post('/api/refresh', (req, res) => {
  if(req.body.refreshToken === 'fake-refresh-token'){
    res.json({
      errorCode: "00",
      errorMessage: 'Token refreshed successfully',
      data: {
        accessToken: 'new-fake-jwt-token',
        refreshToken: 'new-fake-refresh-token'
      }
    });
  }
  else{
    res.status(401).json({ 
      errorCode: '01',
      errorMessage: 'Invalid refresh token',
      data: {
        message: 'Invalid refresh token'
      }
     });
  }
});

//Private API

// FEATURE POSTS
app.post('/api/get-posts', middleware, (req, res) => {
  const page = Number(req.query.page) || 1;
  const pageSize = Number(req.query.pageSize) || 10;

  const data = Array.from({length: pageSize}).map((_, i) => {
    const id = (page - 1) * pageSize + i;
    return {
        errorCode: "00",
        errorMessage: '',
        data: {
            id,
            title: `Post Title ${id}`,
            author: `Author ${id}`,
            description: `This is the description for post ${id}`,
            thumbnail: `https://via.placeholder.com/150?text=Post+${id}`,
            created_at: new Date().toISOString(),
        }
    }
  });
  res.json({
    data,
    total: 10000000
  })
});

app.post('/api/create-post', middleware, (req, res) => {
  const { title, description } = req.body;
  if(!title || !description){
    return res.status(400).json({ 
      errorCode: '01',
      errorMessage: 'Title and description are required',
      data: {
        message: 'Title and description are required'
      }
     });
  }
  res.json({
    errorCode: "00",
    errorMessage: 'Post created successfully',
    data: {
      id: Math.floor(Math.random() * 1000000),
      title,
      description,
      author: `Author ${Math.floor(Math.random() * 1000000)}`,
      thumbnail: `https://via.placeholder.com/150?text=Post+${Math.floor(Math.random() * 1000000)}`,
      status: 'pending',
      created_at: new Date().toISOString()
    }
  });
});

app.post('/api/update-post', middleware, (req, res) => {
  const { id, title, description, status, author, thumbnail } = req.body;
  if(!id || !title || !description || !status){
    return res.status(400).json({ message: 'ID, title, description and status are required' });
  }
  res.json({
    errorCode: "00",
    errorMessage: 'Post updated successfully',
    data: {
      id,
      title,
      description,
      status,
      created_at: new Date().toISOString(),
      author,
      thumbnail,
    }
  });
});

app.post('/api/delete-post', middleware, (req, res) => {
  const { id } = req.body;
  if(!id){
    return res.status(400).json({ 
      errorCode: '01',
      errorMessage: 'ID is required',
      data: {
        message: 'ID is required'
      }
     });
  }
  res.json({
    errorCode: "00",
    errorMessage: 'Post deleted successfully',
    data: { id }
  });
});

// FEATURE POST DETAIL
app.post('/api/get-post-detail', middleware, (req, res) => {
  const { id } = req.body;
  if(!id){
    return res.status(400).json({ 
      errorCode: '01',
      errorMessage: 'ID is required',
      data: {
        message: 'ID is required'
      }
     });
  }
  res.json({
    errorCode: "00",
    errorMessage: '',
    data: {
      id,
      title: `Post Title ${id}`,
      author: `Author ${id}`,
      description: `This is the description for post ${id}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
      thumbnail: `https://via.placeholder.com/150?text=Post+${id}`,
      created_at: new Date().toISOString(),
    }
  });
});


app.listen(3000, () => {
    console.log('API server is running on http://localhost:3000');
})