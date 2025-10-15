import api from './api';

// Description: Get all chores
// Endpoint: GET /api/chores
// Request: {}
// Response: { chores: Array<{ id: string, title: string, description: string, assignedTo: string, status: string, dueDate: string, recurring: boolean, frequency: string }> }
export const getAllChores = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        chores: [
          { 
            _id: '1', 
            title: 'Take out trash', 
            description: 'Empty all trash bins and take to curb', 
            assignedTo: 'Roberto', 
            status: 'pending', 
            dueDate: '2023-07-15',
            recurring: true,
            frequency: 'weekly'
          },
          { 
            _id: '2', 
            title: 'Do dishes', 
            description: 'Wash, dry, and put away all dishes', 
            assignedTo: 'Elyse', 
            status: 'completed', 
            dueDate: '2023-07-14',
            recurring: true,
            frequency: 'daily'
          },
          { 
            _id: '3', 
            title: 'Vacuum living room', 
            description: 'Vacuum the carpet and clean the sofa', 
            assignedTo: 'Jasmine', 
            status: 'in-progress', 
            dueDate: '2023-07-16',
            recurring: false,
            frequency: ''
          },
          { 
            _id: '4', 
            title: 'Mow the lawn', 
            description: 'Cut the grass and edge the driveway', 
            assignedTo: 'Dad', 
            status: 'pending', 
            dueDate: '2023-07-18',
            recurring: true,
            frequency: 'biweekly'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/chores');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get chores for a specific user
// Endpoint: GET /api/chores/user/:id
// Request: {}
// Response: { chores: Array<{ id: string, title: string, description: string, assignedTo: string, status: string, dueDate: string, recurring: boolean, frequency: string }> }
export const getUserChores = (userId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        chores: [
          { 
            _id: '1', 
            title: 'Take out trash', 
            description: 'Empty all trash bins and take to curb', 
            assignedTo: 'Roberto', 
            status: 'pending', 
            dueDate: '2023-07-15',
            recurring: true,
            frequency: 'weekly'
          },
          { 
            _id: '3', 
            title: 'Vacuum living room', 
            description: 'Vacuum the carpet and clean the sofa', 
            assignedTo: 'Roberto', 
            status: 'in-progress', 
            dueDate: '2023-07-16',
            recurring: false,
            frequency: ''
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/chores/user/${userId}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new chore
// Endpoint: POST /api/chores
// Request: { title: string, description: string, assignedTo: string, dueDate: string, recurring: boolean, frequency: string }
// Response: { success: boolean, chore: { id: string, title: string, description: string, assignedTo: string, status: string, dueDate: string, recurring: boolean, frequency: string } }
export const createChore = (data: { 
  title: string, 
  description: string, 
  assignedTo: string, 
  dueDate: string, 
  recurring: boolean, 
  frequency: string 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        chore: { 
          _id: Math.random().toString(36).substr(2, 9), 
          ...data, 
          status: 'pending' 
        } 
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/chores', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update a chore
// Endpoint: PUT /api/chores/:id
// Request: { title?: string, description?: string, assignedTo?: string, status?: string, dueDate?: string, recurring?: boolean, frequency?: string }
// Response: { success: boolean, chore: { id: string, title: string, description: string, assignedTo: string, status: string, dueDate: string, recurring: boolean, frequency: string } }
export const updateChore = (id: string, data: { 
  title?: string, 
  description?: string, 
  assignedTo?: string, 
  status?: string, 
  dueDate?: string, 
  recurring?: boolean, 
  frequency?: string 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        chore: { 
          _id: id, 
          title: data.title || 'Default Title', 
          description: data.description || 'Default Description', 
          assignedTo: data.assignedTo || 'Unassigned', 
          status: data.status || 'pending', 
          dueDate: data.dueDate || '2023-07-20',
          recurring: data.recurring !== undefined ? data.recurring : false,
          frequency: data.frequency || ''
        } 
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/chores/${id}`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Delete a chore
// Endpoint: DELETE /api/chores/:id
// Request: {}
// Response: { success: boolean }
export const deleteChore = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/chores/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};