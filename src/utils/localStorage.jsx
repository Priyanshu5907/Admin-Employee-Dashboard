
const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@company.com",
    "password": "123",
    "taskCounts": {
      "total": 3,
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Update Homepage Banner",
        "taskDescription": "Redesign the main hero banner for the upcoming winter sale.",
        "taskDate": "2026-12-08",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix Navigation Bug",
        "taskDescription": "Resolve the dropdown menu alignment issue on mobile screens.",
        "taskDate": "2026-12-05",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Client Presentation",
        "taskDescription": "Prepare and deliver the Q4 progress deck to the client.",
        "taskDate": "2026-12-02",
        "category": "Management"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Priya",
    "email": "employee2@company.com",
    "password": "123",
    "taskCounts": {
      "total": 4,
      "active": 2,
      "newTask": 1,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Database Backup",
        "taskDescription": "Perform a full backup of the production user database.",
        "taskDate": "2026-12-08",
        "category": "Database"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "API Rate Limiting",
        "taskDescription": "Implement rate limiting on public authentication endpoints.",
        "taskDate": "2026-12-09",
        "category": "Security"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Optimize Search Query",
        "taskDescription": "Reduce execution time for product catalog search queries.",
        "taskDate": "2026-12-04",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Write Unit Tests",
        "taskDescription": "Add test coverage for the new payment gateway service.",
        "taskDate": "2026-12-01",
        "category": "Testing"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Rohan",
    "email": "employee3@company.com",
    "password": "123",
    "taskCounts": {
      "total": 3,
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Social Media Campaign",
        "taskDescription": "Draft copy and graphics for the New Year social media rollout.",
        "taskDate": "2026-12-10",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "SEO Audit",
        "taskDescription": "Analyze organic traffic drops and update meta tags.",
        "taskDate": "2026-12-06",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Email Newsletter",
        "taskDescription": "Send out the weekly product digest to subscribers.",
        "taskDate": "2026-12-03",
        "category": "Content"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Ananya",
    "email": "employee4@company.com",
    "password": "123",
    "taskCounts": {
      "total": 3,
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Server Migration",
        "taskDescription": "Migrate staging environment to the new cloud cluster.",
        "taskDate": "2026-12-08",
        "category": "DevOps"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "SSL Certificate Renewal",
        "taskDescription": "Renew and deploy wildcard SSL certificates before expiration.",
        "taskDate": "2026-12-11",
        "category": "Security"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "CI/CD Pipeline Fix",
        "taskDescription": "Fix broken build step in the automated deployment workflow.",
        "taskDate": "2026-12-05",
        "category": "DevOps"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Vikram",
    "email": "employee5@company.com",
    "password": "123",
    "taskCounts": {
      "total": 4,
      "active": 1,
      "newTask": 1,
      "completed": 2,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "User Onboarding Flow",
        "taskDescription": "Create wireframes for the simplified 3-step signup process.",
        "taskDate": "2026-12-09",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Usability Testing",
        "taskDescription": "Conduct 5 user interviews on the new dashboard layout.",
        "taskDate": "2026-12-04",
        "category": "Research"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Icon Set Export",
        "taskDescription": "Export all custom UI icons as optimized SVGs for engineering.",
        "taskDate": "2026-12-02",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Accessibility Review",
        "taskDescription": "Audit color contrast ratios across all dark mode screens.",
        "taskDate": "2026-11-30",
        "category": "Design"
      }
    ]
  }
];

const admin = [
  {
    "id": 101,
    "firstName": "Arjun",
    "email": "admin@me.com",
    "password": "123"
  }
];


 export const setLocalStorageData = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
 } 
 export const getLocalStorageData = () => {
    const employees = JSON.parse(localStorage.getItem('employees'));
    const admin = JSON.parse(localStorage.getItem('admin'));
    return {employees, admin};

 }
