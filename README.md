## 🧩 UserContext & Profile Rendering Update

This update introduces global user state management using React's Context API, along with a profile page that responds dynamically based on authentication status.

## ✅ What’s Included

1. Added UserContext
  A new UserContext was created to manage user authentication data across the app without prop drilling.

3. Updated Profile Component
  The Profile component now consumes user data using useContext(UserContext) for cleaner and more scalable state access.

4. Conditional Rendering
   
  The Profile page displays:

    - User details when logged in
    - "Please Login" message when no user is authenticated
    - This improves user experience and prevents unauthorized access to profile content.
