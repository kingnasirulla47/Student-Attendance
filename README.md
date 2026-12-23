# User Registration

## 1. Install
Install Node.js (20.19 or newer; the LTS version is best), open a terminal in this folder, then run:

    npm install

(To recreate the dependencies from scratch: `npm install express mongoose dotenv`)

## 2. MongoDB Atlas (free)
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a cluster and choose the **Free** tier. Pick a nearby region (e.g. Mumbai).
3. Create a **database user** with a username and password. This is separate from your Atlas login.
4. In the **IP access list** (network access), add your current IP address.
5. Click **Connect** on the cluster, choose **Drivers**, and copy the connection string.

Menu names in Atlas change from time to time, so they may differ slightly.

## 3. Configure .env
Replace the MONGODB_URI line with your string. Put in your password and add the database name `user_registration` before the `?`:

    MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.xxxxx.mongodb.net/user_registration?retryWrites=true&w=majority
    PORT=3000

If the password has characters such as @ # / : then URL-encode them (@ becomes %40), or use only letters and numbers.
Never upload .env to GitHub (.gitignore already excludes it).

**Local MongoDB instead?** Install MongoDB Community Server, start it, and keep .env as it is.

## 4. Run

    npm start

When you see "Connected to MongoDB", open http://localhost:3000

## 5. Check the saved data
In Atlas, open your cluster's data browser (**Browse Collections** / **Data Explorer**) and look at `user_registration` > `users`.
With a local database, use MongoDB Compass.

## Common problems
- **bad auth**: wrong database username or password.
- **Timeout / could not connect**: your IP is not in the access list (it can change when you switch networks).
- **ECONNREFUSED 127.0.0.1**: local MongoDB is not running.
- **querySrv ECONNREFUSED**: your network's DNS may be blocking it. Try another network or DNS server.
- **EADDRINUSE**: change PORT in .env.
