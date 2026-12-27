# Notes

A simple notes web application built with Next.js.

## 1. Environment variables

**General**

- `IRON_SESSION_PASSWORD=` iron-session cookie password.

**MySQL**

- `MYSQL_HOST=` MySQL host.
- `MYSQL_DATABASE=` MySQL database.
- `MYSQL_USERNAME=` MySQL username.
- `MYSQL_PASSWORD=` MySQL password.
- `MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL=` MySQL allow public key retrieval - optional, defaults to false. 

**Development**

- `ALLOWED_DEV_ORIGINS=` Comma separated list of origins.

## 2. How to install

### 2.1 Clone repo

```bash
git clone https://github.com/zaironjacobs/notes
```

### 2.2 Environment variables

Copy the example and fill in the environment variables:

```bash
cp .env.local.example .env.local
```

### 2.3 Install Node.js

[Node.js](https://nodejs.org/en/download)

### 2.4 Install MySQL

[MySQL](https://www.mysql.com)

### 2.5 Install application

```bash
npm install
```

### 2.6 Run migration

```bash
npm run migrate
```

### 2.7 Create build

```bash
npm run build
```

### 2.8 Run application

```bash
npm run start
```

## 3. Screenshots

### Login

<img alt="notes" src="https://i.imgur.com/K3b81Wu.png">

### Sign Up

<img alt="notes" src="https://i.imgur.com/s8ohjgn.png">

### My Notes

<img alt="notes" src="https://i.imgur.com/5bufQyx.png">

### Note

<img alt="notes" src="https://i.imgur.com/I5bIY8s.png">
