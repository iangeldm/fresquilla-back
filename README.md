<div align="center">

# Fresquilla API

### REST API for the Fresquilla site and its admin panel

[![CI](https://github.com/iangeldm/fresquilla-back/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/fresquilla-back/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-2.0.0-10B981)](CHANGELOG.md)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

The API behind [fresquilla-app](https://github.com/iangeldm/fresquilla-app).

| Route          | Public                    | With the admin's token     |
| -------------- | ------------------------- | -------------------------- |
| `/api/admin`   | Sign in                   | Profile                    |
| `/api/blog`    | Read one or all the posts | Create and delete posts    |
| `/api/contact` | Send a message            | Read and delete messages   |
| `/api/claim`   | Send a complaint          | Read and delete complaints |

## Stack

[Express](https://expressjs.com/) with
[TypeScript](https://www.typescriptlang.org/), run by tsx. The data lives in
[MongoDB](https://www.mongodb.com/) through Mongoose, the sessions are JWT and
the images go to [Cloudinary](https://cloudinary.com/).

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/fresquilla-back.git
cd fresquilla-back
pnpm install
pnpm dev
```

Create `.env` with these variables:

| Variable                                                               | Use                     |
| ---------------------------------------------------------------------- | ----------------------- |
| `MONGO_URI`                                                            | MongoDB connection      |
| `JWT_SECRET`                                                           | Signs the admin's token |
| `FRONTEND_URL`                                                         | Origin allowed by CORS  |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Blog images             |
| `PORT`                                                                 | Port, 4000 by default   |

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:4000` |
| `pnpm start`          | Serve the production build                    |
| `pnpm build`          | Production build                              |
| `pnpm check`          | Type check                                    |
| `pnpm eslint`         | Lint                                          |
| `pnpm eslint:fix`     | Lint and fix                                  |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Structure

```text
src/
├── config/        database connection
├── controllers/   logic of each route
├── middleware/    token check and upload limits
├── models/        Mongoose schemas
└── routes/        Express routers
```

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |

## Support the project

If Fresquilla API is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20Fresquilla%20API-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license. You can use, copy, modify and
distribute it for anything you like, on one condition: keep the copyright notice.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>
