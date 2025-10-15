function fetchPostsCallback(cb) {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(data => {
            data.sort((a, b) => b.title.length - a.title.length);
            cb(data);
        });
}

function fetchCommentsCallback(cb) {
    fetch('https://jsonplaceholder.typicode.com/comments')
        .then(res => res.json())
        .then(data => {
            data.sort((a, b) => a.name.localeCompare(b.name));
            cb(data);
        });
}

fetchPostsCallback(posts => console.log('Posts:', posts));
fetchCommentsCallback(comments => console.log('Comments:', comments));

function fetchUsersPromise() {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(users => users.map(u => ({
            id: u.id,
            name: u.name,
            username: u.username,
            email: u.email,
            phone: u.phone
        })));
}

function fetchTodosPromise() {
    return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(res => res.json())
        .then(todos => todos.filter(todo => !todo.completed));
}

fetchUsersPromise().then(users => console.log('Users:', users));
fetchTodosPromise().then(todos => console.log('Todos:', todos));

async function fetchAllAsync() {
    try {
        const postsRes = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await postsRes.json();
        posts.sort((a, b) => b.title.length - a.title.length);

        const commentsRes = await fetch('https://jsonplaceholder.typicode.com/comments');
        const comments = await commentsRes.json();
        comments.sort((a, b) => a.name.localeCompare(b.name));

        const usersRes = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await usersRes.json();
        const usersFiltered = users.map(u => ({
            id: u.id,
            name: u.name,
            username: u.username,
            email: u.email,
            phone: u.phone
        }));

        const todosRes = await fetch('https://jsonplaceholder.typicode.com/todos');
        const todos = await todosRes.json();
        const todosFiltered = todos.filter(todo => !todo.completed);

        console.log('Posts:', posts);
        console.log('Comments:', comments);
        console.log('Users:', usersFiltered);
        console.log('Todos:', todosFiltered);

    } catch (err) {
        console.error(err);
    }
}

fetchAllAsync();
