# Testing the Mock Database Application

## Current Status

✅ Server is running on http://localhost:3000
✅ Mock database is loaded with 5 templates and 1 project
✅ Enhanced logging added to track all operations

## How to Test

### 1. Login

- Go to http://localhost:3000/sign-in
- Enter ANY email and password (e.g., test@example.com / password123)
- In mock mode, any credentials will work!
- Click "Sign In"

### 2. View Templates

- After login, you'll be redirected to the dashboard
- You should see "Start from a template" section
- 4 templates should be displayed (Flash Sale, Travel, Car Sale, Social Media Post)
- The logs will show:
  ```
  🎯 /api/projects/templates GET request received
  📄 Query params: page=1, limit=4
  🔍 Mock DB Query - Projects table, condition: ...
  ✅ Returning X templates
  ```

### 3. Create Project from Template

- Click on any template card
- If it's a PRO template, you'll see a paywall message
- If it's a free template, it will create a new project
- The logs will show:
  ```
  🎯 /api/projects POST request received
  📝 Creating project: [Name] ([Width]x[Height])
  👤 User ID: test-user-1
  📝 INSERT into table type: projects
  ✅ Created new project: [Name] (ID: [UUID])
  ✅ Created project with ID: [UUID]
  ```
- You'll be redirected to the editor: /editor/[project-id]

### 4. View Your Projects

- Scroll down on the dashboard to "Recent projects" section
- You should see your newly created projects
- Each project card shows name and dimensions

### 5. Test Editor Tools

- Once in the editor, test:
  - Drawing tools (left sidebar)
  - Text tools
  - Shape tools
  - Filters
  - AI features (if configured)
  - Save functionality

## What to Look For in Logs

### Successful Template Loading:

```
🎯 /api/projects/templates GET request received
📄 Query params: page=1, limit=4
🔍 Mock DB Query - Projects table, condition: {"isTemplate":true}
SELECT Results: 5 records
✅ Returning 4 templates
```

### Successful Project Creation:

```
🎯 /api/projects POST request received
📝 Creating project: Flash Sale Banner project (1080x1080)
👤 User ID: test-user-1
📝 INSERT into table type: projects
✅ Created new project: Flash Sale Banner project (ID: abc-123-def)
✅ Created project with ID: abc-123-def
```

### If You See Issues:

**No templates loading:**

- Check if you see the GET request in logs
- If no request, check browser console (F12) for errors
- If request appears but fails, check the condition parsing

**Cannot create project:**

- Check if you see the POST request in logs
- Verify the INSERT logs appear
- Check if getTableType returns "projects"
- Look for any error messages

**Templates show but clicking doesn't work:**

- Check if the POST request appears
- Check for authorization errors (Unauthorized)
- Verify user ID is "test-user-1"

## Test Data Available

### Templates (5 total):

1. Flash Sale Banner - 1080x1080 (Free)
2. Travel Adventure - 1920x1080 (Free)
3. Car Sale Promotion - 1200x630 (Free)
4. Coming Soon (Pro) - 1080x1350 (PRO) ⭐
5. Social Media Post - 1080x1080 (Free)

### Projects (1 total):

1. My First Design - 800x600 (User project)

### Test User:

- ID: test-user-1
- Email: test@example.com
- Name: Test User

## Expected Behavior

✅ **Login:** Accept any credentials, log in as test user
✅ **Templates:** Show first 4 templates on dashboard
✅ **Create:** Click template → Create project → Open editor
✅ **Projects:** Show all user projects (initially 1 + any new ones)
✅ **Editor:** Load project JSON and render canvas
✅ **Save:** Update project in mock database
✅ **Delete:** Remove project from mock database
✅ **Duplicate:** Create copy of project

## Notes

- All data is in-memory and will reset when server restarts
- No actual files are saved
- Thumbnails won't generate (thumbnailUrl is null)
- AI features require API keys to be configured
- Image uploads require Uploadthing to be configured
