
import { Component, inject, signal } from '@angular/core';
import { PostService, Post } from '../post-service';

@Component({
  selector: 'app-posts',
  imports: [],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts {

  postService = inject(PostService);

  posts = signal<Post[]>([]);

  message = signal('');

  // GET ALL POSTS

  loadPosts() {

    this.postService.getPosts().subscribe({

      next: data => {

        this.posts.set(data);

        this.message.set('Posts loaded successfully');

      },

      error: err => {

        console.log(err);

        this.message.set('Unable to load posts');

      }

    });

  }

  // GET POST BY ID

  getPost(id: number) {

    this.postService.getPostById(id).subscribe({

      next: data => {

        console.log(data);

        this.message.set('Post found: ' + data.title);

      },

      error: err => {

        console.log(err);

        this.message.set('Post not found');

      }

    });

  }

  // POST

  addPost() {

    let newPost = {

      userId: 1,

      title: 'Angular Training',

      body: 'Learning HTTP operations using Angular'

    };

    this.postService.addPost(newPost).subscribe({

      next: data => {

        console.log('Created:', data);

        this.posts.update(oldPosts => [

          ...oldPosts,

          data

        ]);

        this.message.set('Post created successfully');

      },

      error: err => console.log(err)

    });

  }

  // PUT

  updatePost(post: Post) {

    let updatedPost = {

      ...post,

      title: 'Updated Post Title'

    };

    this.postService.updatePost(

      post.id, updatedPost

    ).subscribe({

      next: data => {

        console.log('Updated:', data);

        this.posts.update(oldPosts =>

          oldPosts.map(p => p.id === post.id ? data : p)

        );

        this.message.set('Post updated successfully');

      },

      error: err => console.log(err)

    });

  }

  // DELETE

  deletePost(id: number) {

    this.postService.deletePost(id).subscribe({

      next: data => {

        console.log('Deleted:', data);

        this.posts.update(oldPosts =>

          oldPosts.filter(p => p.id !== id)

        );

        this.message.set('Post deleted successfully');

      },

      error: err => console.log(err)

    });

  }

}
