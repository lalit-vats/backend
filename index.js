require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

const gitHubData = {
  "login": "lalit-vats",
  "id": 117825355,
  "node_id": "U_kgDOBwXfSw",
  "avatar_url": "https://avatars.githubusercontent.com/u/117825355?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/lalit-vats",
  "html_url": "https://github.com/lalit-vats",
  "followers_url": "https://api.github.com/users/lalit-vats/followers",
  "following_url": "https://api.github.com/users/lalit-vats/following{/other_user}",
  "gists_url": "https://api.github.com/users/lalit-vats/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/lalit-vats/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/lalit-vats/subscriptions",
  "organizations_url": "https://api.github.com/users/lalit-vats/orgs",
  "repos_url": "https://api.github.com/users/lalit-vats/repos",
  "events_url": "https://api.github.com/users/lalit-vats/events{/privacy}",
  "received_events_url": "https://api.github.com/users/lalit-vats/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 7,
  "public_gists": 0,
  "followers": 0,
  "following": 2,
  "created_at": "2022-11-09T11:35:44Z",
  "updated_at": "2025-08-26T08:10:11Z"
}

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("", (req, res) => {
    res.send("Hello from the other side")
})
app.get("/login", (req, res) =>{
    res.send('<h1>Login Page</h1>')
})

app.get("/service",(rq, res)=>{
    res.send("<h2>Welcome to my first express app</h2>")
})

app.get("/github", (req, res) =>{
    res.json(gitHubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
