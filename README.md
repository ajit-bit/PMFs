# 🎓 Faculty Performance Management System (FPMS)

## 📋 Overview
The Faculty Performance Management System (FPMS) is a comprehensive web application designed to manage and evaluate faculty performance metrics across various academic and research parameters. The system is built using the MERN stack (MongoDB, Express.js, React, Node.js) and provides a structured way for faculty members to submit their performance data, which is then evaluated and scored according to predefined criteria.

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v16.x or higher)
- MongoDB (v5.0 or higher)
- npm (v8.x or higher) or yarn (v1.22.x or higher)
- Git (for version control)

### 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/faculty-pms.git
   cd faculty-pms
   ```

2. **Set up the backend**
   ```bash
   cd backend
   npm install
   ```

3. **Set up the frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   - Create a `.env` file in the `backend` directory with:
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/faculty_pms
     JWT_SECRET=your_secure_jwt_secret
     UPLOAD_DIR=./uploads
     NODE_ENV=development
     ```
   - Create a `.env` file in the `frontend` directory with:
     ```env
     REACT_APP_API_URL=http://localhost:5000/api
     ```

## 🏗 Project Structure

### Frontend (`/frontend`)
- **`/src`**: Contains all the React application source code
  - **`/components`**: Individual form components for each section of the performance metrics
  - **`/styles`**: CSS files for styling components
  - **`App.jsx`**: Main application component that manages state and routing
  - **`main.jsx`**: Application entry point

### Backend (`/backend`)
- **`/config`**: Database configuration
  - `db.js`: MongoDB connection setup
- **`/models`**: Mongoose schemas and models
  - `FormModel.js`: Main form data schema
  - `part1.js`: Additional schema definitions
- **`/routes`**: API route handlers
  - `formRoutes.js`: Main API endpoints for form operations
  - `part1route.js`: Additional route handlers
- **`/uploads`**: Directory for storing uploaded files
- **`server.js`**: Main server file that sets up Express and connects to the database

## Component Breakdown

### Page 1: Basic Information
- **`part1.jsx` (FacultyForm)**: Captures basic faculty information including personal details, contact information, and academic qualifications.

### Page 2: Teaching & Assessment
- **`part2.jsx` (TeachingEvaluation)**: Tracks teaching evaluation metrics.
- **`part3.jsx` (Innovation)**: Records innovative teaching methods and materials.
- **`part4.jsx` (ExaminationAssessmentTable)**: Manages examination and assessment details.

### Page 3: Research & Publications
- **`part5.jsx` (JournalPublication)**: Tracks journal publications.
- **`part6.jsx` (BookPublications)**: Manages book publications.
- **`part7.jsx` (ConferencePublications)**: Records conference papers and presentations.
- **`part8.jsx` (BookChapters)**: Tracks book chapters authored.
- **`part9.jsx` (ResearchGrants)**: Manages research grant information.
- **`part10.jsx` (Patents)**: Records patents filed/awarded.
- **`part11.jsx` (Copyrights)**: Tracks copyrights obtained.
- **`part12.jsx` (ReviewWork)**: Records journal/conference paper reviews.
- **`part13.jsx` (PhdScholar)**: Manages PhD supervision details.

### Page 4: Institutional & Social Contributions
- **`part14.jsx` (StudentActivity)**: Tracks student mentoring and activities.
- **`part15.jsx` (FacultyActivityMarks)**: Manages faculty development programs.
- **`part16.jsx` (InteractionWithOutsideWorld)**: Records industry interactions.
- **`part17.jsx` (Admin)**: Tracks administrative responsibilities.
- **`part18.jsx` (ContributionToSociety)**: Records social/community services.

### Page 5: Skill Enhancement
- **`part19.jsx` (SkillEnhancement)**: Tracks professional development activities.

### Page 6: Performance Management System (PMS)
- **`part20.jsx` (PMSTable)**: Self-assessment scores.
- **`part21.jsx` (PMSTable1)**: Department-level assessment.
- **`part22.jsx` (PMSTable2)**: College-level assessment.

### Page 7: Submission & Attachments
- **`part23.jsx` (ListOfEnclosures)**: Checklist of required documents.
- **`UploadForm.jsx`**: Handles file uploads for supporting documents.

## Backend Integration

The frontend communicates with the backend through RESTful API endpoints:

### Main API Endpoints
- `POST /api/forms`: Submit a new faculty performance form
- `GET /api/forms`: Retrieve all submitted forms
- `GET /api/forms/:id`: Get a specific form by ID
- `PUT /api/forms/:id`: Update an existing form
- `DELETE /api/forms/:id`: Delete a form
- `POST /api/upload`: Handle file uploads

### File Upload System
- Files are stored in the `/backend/uploads` directory
- Each faculty member gets a dedicated subdirectory based on their name
- Supported file types include PDF, DOCX, JPG, and PNG
- File size is limited to 5MB per upload

## Data Flow
1. Faculty members log in and access the performance management system
2. They navigate through the multi-page form, entering data in each section
3. The form state is managed centrally in App.jsx
4. Upon submission, data is sent to the backend API
5. Files are uploaded separately and linked to the form data
6. The system calculates scores based on predefined criteria
7. Administrators can review, verify, and export the performance data

## 🚀 Detailed Setup Instructions

### Backend Setup

1. **Database Setup**
   - Install MongoDB Community Edition from [MongoDB's official website](https://www.mongodb.com/try/download/community)
   - Start MongoDB service:
     ```bash
     # For Windows
     net start MongoDB
     
     # For macOS (using Homebrew)
     brew services start mongodb-community
     
     # For Linux (Ubuntu/Debian)
     sudo systemctl start mongod
     ```

2. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Run Database Migrations**
   ```bash
   # Create necessary indexes
   node scripts/create-indexes.js
   ```

4. **Start the Backend Server**
   ```bash
   # Development mode with hot-reload
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Development Server**
   ```bash
   # Start the development server
   npm start
   ```
   The application will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```
   This will create an optimized production build in the `build` folder.

## 🌐 Deployment

### Backend Deployment (Using PM2)

1. **Install PM2 globally**
   ```bash
   npm install -g pm2
   ```

2. **Start the backend with PM2**
   ```bash
   cd backend
   pm2 start server.js --name "fpms-backend"
   ```

3. **Enable PM2 to start on system boot**
   ```bash
   pm2 startup
   pm2 save
   ```

### Frontend Deployment (Using Nginx)

1. **Install Nginx**
   ```bash
   # For Ubuntu/Debian
   sudo apt update
   sudo apt install nginx
   
   # For CentOS/RHEL
   sudo yum install nginx
   ```

2. **Configure Nginx**
   Create a new configuration file at `/etc/nginx/sites-available/fpms`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           root /path/to/frontend/build;
           try_files $uri /index.html;
       }
       
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

3. **Enable the site and restart Nginx**
   ```bash
   sudo ln -s /etc/nginx/sites-available/fpms /etc/nginx/sites-enabled/
   sudo nginx -t  # Test configuration
   sudo systemctl restart nginx
   ```

## 🔧 Environment Variables

## 🔒 Security Best Practices

### Authentication & Authorization
- Implement JWT-based authentication for all API endpoints
- Use role-based access control (RBAC) for different user types (admin, faculty, reviewer)
- Implement rate limiting to prevent brute force attacks
- Use HTTP-only cookies for storing JWT tokens

### Data Protection
- Encrypt sensitive data at rest and in transit
- Implement CSRF protection
- Use Helmet.js for securing Express.js headers
- Regular security audits and dependency updates

### File Upload Security
- Validate file types (whitelist allowed extensions)
- Scan uploads for malware
- Store files outside the web root
- Set appropriate file permissions
- Implement virus scanning for uploaded files

### API Security
- Implement request validation using Joi or express-validator
- Use HTTPS in production
- Implement CORS properly
- Sanitize all user inputs
- Use parameterized queries to prevent SQL injection

## 🚀 Future Roadmap

### Phase 1: Core Functionality (Current)
- [x] Basic faculty information management
- [x] Performance metrics tracking
- [x] Document upload functionality
- [x] Basic reporting

### Phase 2: Enhanced Features (In Progress)
- [ ] User authentication and authorization
- [ ] Role-based access control
- [ ] Automated email notifications
- [ ] Data validation and verification workflows

### Phase 3: Advanced Features (Planned)
- [ ] Advanced analytics dashboard
- [ ] Integration with institutional systems (HR, LMS, etc.)
- [ ] Mobile-responsive design improvements
- [ ] Offline data collection capability
- [ ] Multi-language support

### Phase 4: Scalability & Performance
- [ ] API documentation with Swagger/OpenAPI
- [ ] Load testing and optimization
- [ ] Microservices architecture migration
- [ ] Containerization with Docker
- [ ] Kubernetes orchestration for high availability

## 👥 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add your commit message here"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Create a Pull Request**
   - Fill in the PR template
   - Reference any related issues
   - Request reviews from maintainers

### Development Workflow

1. **Coding Standards**
   - Follow the existing code style
   - Write meaningful commit messages
   - Keep PRs focused and small

2. **Testing**
   - Write unit tests for new features
   - Run existing tests before pushing
   - Update documentation as needed

3. **Code Review**
   - All PRs require at least one approval
   - Address review comments promptly
   - Keep the conversation constructive

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Getting Help

If you encounter any issues or have questions:

1. **Check the [Issues](https://github.com/your-username/faculty-pms/issues) page** to see if your question has already been answered.
2. **Search the documentation** - Your answer might be in the docs.
3. **Open a new issue** if you can't find an answer to your question.

## 🌟 Show Your Support

If you find this project useful, please consider giving it a ⭐️ on GitHub!

## 📧 Contact

For any queries, please contact [your-email@example.com](mailto:your-email@example.com)

---

<div align="center">
  Made with ❤️ by Your Organization
</div>
