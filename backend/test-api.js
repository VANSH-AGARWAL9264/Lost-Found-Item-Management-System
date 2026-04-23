fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        name: 'Test',
        email: 'testxyz@test.com',
        password: 'password'
    })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.error(err));
