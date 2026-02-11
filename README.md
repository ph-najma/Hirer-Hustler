# Hirer-Hustler API

A backend API built with NestJS for a job marketplace platform where Hirers can post jobs and Hustlers can apply to them.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Two User Roles**:
  - **Hirer**: Can register, login, post jobs, view applicants, and select candidates
  - **Hustler**: Can register, login, view open jobs, and apply to jobs with file uploads
- **Job Management**: Create jobs with title, description, budget, and required skills
- **Application System**: Hustlers can apply with a message, expected cost, and supporting files
- **File Upload**: Integration with Cloudinary for storing resumes and portfolios
- **Candidate Selection**: Hirers can view all applicants and select the best candidate

## Tech Stack

- **Framework**: NestJS (Node.js)
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens) with Passport
- **File Storage**: Cloudinary
- **Validation**: class-validator, class-transformer

## Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB (local installation or MongoDB Atlas account)
- Cloudinary account (free tier available)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Assessment
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/hirer-hustler
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hirer-hustler

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Server Port (optional, defaults to 3000)
PORT=3000
```

## Environment Variables

### MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB locally
- Use: `MONGODB_URI=mongodb://localhost:27017/hirer-hustler`

**Option 2: MongoDB Atlas (Cloud)**
- Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster and get your connection string
- Use: `MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hirer-hustler`

### Cloudinary Setup

1. Sign up for a free account at [Cloudinary](https://cloudinary.com/)
2. Go to your Dashboard
3. Copy your:
   - Cloud Name
   - API Key
   - API Secret
4. Add them to your `.env` file

### JWT Secret

Generate a strong secret key for JWT tokens. You can use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Running the Application

### Development Mode
```bash
npm run start:dev
```

The application will start on `http://localhost:3000` (or your configured PORT).

### Production Mode
```bash
npm run build
npm run start:prod
```

## API Endpoints

### Authentication

#### Register
- **POST** `/auth/register`
- **Body**:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "hirer" // or "hustler"
}
```

#### Login
- **POST** `/auth/login`
- **Body**:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response**: Returns `access_token` and user details

### Jobs (Protected - Requires JWT)

#### Create Job (Hirer only)
- **POST** `/jobs`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "title": "Web Developer Needed",
  "description": "Looking for an experienced web developer",
  "budget": 5000,
  "requiredSkills": ["JavaScript", "React", "Node.js"]
}
```

#### Get All Open Jobs (Hustler only)
- **GET** `/jobs`
- **Headers**: `Authorization: Bearer <token>`

#### Get My Jobs (Hirer only)
- **GET** `/jobs/my-jobs`
- **Headers**: `Authorization: Bearer <token>`

#### Get Job by ID
- **GET** `/jobs/:id`
- **Headers**: `Authorization: Bearer <token>`

#### Get Applicants for a Job (Hirer only)
- **GET** `/jobs/:id/applicants`
- **Headers**: `Authorization: Bearer <token>`

#### Select Candidate (Hirer only)
- **POST** `/jobs/:id/select-candidate`
- **Headers**: `Authorization: Bearer <token>`
- **Body**:
```json
{
  "applicationId": "application-id-here"
}
```

### Applications (Protected - Requires JWT)

#### Apply to Job (Hustler only)
- **POST** `/applications/job/:jobId`
- **Headers**: `Authorization: Bearer <token>`
- **Content-Type**: `multipart/form-data`
- **Body** (form-data):
  - `message`: "I'm interested in this position..."
  - `expectedCost`: 4500
  - `file`: (file upload - PDF, DOC, DOCX, JPG, PNG)

#### Get My Applications (Hustler only)
- **GET** `/applications/my-applications`
- **Headers**: `Authorization: Bearer <token>`

## Example Usage

### 1. Register as a Hirer
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "hirer@example.com",
    "password": "password123",
    "name": "John Hirer",
    "role": "hirer"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "hirer@example.com",
    "password": "password123"
  }'
```

### 3. Create a Job
```bash
curl -X POST http://localhost:3000/jobs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Full Stack Developer",
    "description": "Need an experienced developer",
    "budget": 10000,
    "requiredSkills": ["Node.js", "React", "MongoDB"]
  }'
```

### 4. Apply to a Job (as Hustler)
```bash
curl -X POST http://localhost:3000/applications/job/JOB_ID \
  -H "Authorization: Bearer HUSTLER_TOKEN" \
  -F "message=I am very interested in this position" \
  -F "expectedCost=8000" \
  -F "file=@/path/to/resume.pdf"
```

## Project Structure

```
src/
├── auth/                 # Authentication module
│   ├── decorators/      # Custom decorators (Roles)
│   ├── guards/          # Auth guards (JWT, Roles)
│   ├── strategies/      # Passport strategies
│   ├── dto/             # Data Transfer Objects
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/               # User module
│   ├── schemas/         # Mongoose schemas
│   ├── users.service.ts
│   └── users.module.ts
├── jobs/                # Jobs module
│   ├── schemas/
│   ├── dto/
│   ├── jobs.controller.ts
│   ├── jobs.service.ts
│   └── jobs.module.ts
├── applications/        # Applications module
│   ├── schemas/
│   ├── dto/
│   ├── cloudinary.config.ts
│   ├── applications.controller.ts
│   ├── applications.service.ts
│   └── applications.module.ts
├── app.module.ts        # Root module
└── main.ts              # Application entry point
```

## File Storage Service

This application uses **Cloudinary** for file storage. Cloudinary provides:
- Free tier with generous storage limits
- Automatic file optimization
- Support for various file formats (PDF, DOC, images)
- Secure file URLs
- Easy integration with NestJS

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Role-based access control (RBAC)
- Input validation with class-validator
- Protected routes with guards

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Testing

You can test the API using:
- Postman
- cURL
- Thunder Client (VS Code extension)
- Any HTTP client

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (if using local)
- Check your connection string in `.env`
- Verify network access for MongoDB Atlas

### Cloudinary Upload Issues
- Verify your Cloudinary credentials in `.env`
- Check file size limits (free tier: 10MB)
- Ensure file format is supported

### JWT Token Issues
- Make sure to include `Authorization: Bearer <token>` header
- Check token expiration (default: 7 days)
- Verify JWT_SECRET is set correctly

## License

MIT

## Author

Built with NestJS and TypeScript
