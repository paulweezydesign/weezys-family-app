import api from './api';

// Description: Get user dashboard data
// Endpoint: GET /api/dashboard
// Request: {}
// Response: { widgets: Array<{ id: string, type: string, position: { x: number, y: number }, size: { width: number, height: number }, content: any }> }
export const getUserDashboard = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        widgets: [
          { 
            id: '1', 
            type: 'chore', 
            position: { x: 0, y: 0 }, 
            size: { width: 2, height: 1 }, 
            content: { title: 'My Chores', data: [
              { id: '1', title: 'Take out trash', status: 'pending', dueDate: '2023-07-15' },
              { id: '2', title: 'Do dishes', status: 'completed', dueDate: '2023-07-14' },
              { id: '3', title: 'Vacuum living room', status: 'in-progress', dueDate: '2023-07-16' }
            ]}
          },
          { 
            id: '2', 
            type: 'chat', 
            position: { x: 2, y: 0 }, 
            size: { width: 1, height: 1 }, 
            content: { title: 'Recent Messages', data: [
              { id: '1', sender: 'Mom', message: 'Dinner at 6pm!', time: '10:30 AM' },
              { id: '2', sender: 'Dad', message: 'Going to be late today', time: '11:45 AM' }
            ]}
          },
          { 
            id: '3', 
            type: 'blog', 
            position: { x: 0, y: 1 }, 
            size: { width: 3, height: 1 }, 
            content: { title: 'Recent Posts', data: [
              { id: '1', author: 'Mom', title: 'Family Vacation Plans', date: '2023-07-10' },
              { id: '2', author: 'Elyse', title: 'My Science Project', date: '2023-07-12' }
            ]}
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/dashboard');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update user dashboard layout
// Endpoint: PUT /api/dashboard
// Request: { widgets: Array<{ id: string, position: { x: number, y: number }, size: { width: number, height: number } }> }
// Response: { success: boolean }
export const updateDashboardLayout = (data: { widgets: Array<{ id: string, position: { x: number, y: number }, size: { width: number, height: number } }> }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put('/api/dashboard', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Add a widget to dashboard
// Endpoint: POST /api/dashboard/widget
// Request: { type: string, position: { x: number, y: number }, size: { width: number, height: number } }
// Response: { success: boolean, widget: { id: string, type: string, position: { x: number, y: number }, size: { width: number, height: number }, content: any } }
export const addWidget = (data: { type: string, position: { x: number, y: number }, size: { width: number, height: number } }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        widget: { 
          id: Math.random().toString(36).substr(2, 9), 
          type: data.type, 
          position: data.position, 
          size: data.size, 
          content: { title: `New ${data.type} Widget`, data: [] } 
        } 
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/dashboard/widget', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Remove a widget from dashboard
// Endpoint: DELETE /api/dashboard/widget/:id
// Request: {}
// Response: { success: boolean }
export const removeWidget = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/dashboard/widget/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};