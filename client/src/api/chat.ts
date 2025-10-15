import api from './api';

// Description: Get all chat rooms
// Endpoint: GET /api/chat/rooms
// Request: {}
// Response: { rooms: Array<{ id: string, name: string, type: string, members: Array<string>, lastMessage: { sender: string, content: string, timestamp: string } }> }
export const getChatRooms = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        rooms: [
          { 
            _id: 'family', 
            name: 'Family Group', 
            type: 'group', 
            members: ['Mom', 'Dad', 'Elyse', 'Jasmine', 'Roberto'], 
            lastMessage: { 
              sender: 'Mom', 
              content: 'Dinner at 6pm!', 
              timestamp: '2023-07-14T10:30:00Z' 
            } 
          },
          { 
            _id: 'mom-elyse', 
            name: 'Mom & Elyse', 
            type: 'direct', 
            members: ['Mom', 'Elyse'], 
            lastMessage: { 
              sender: 'Elyse', 
              content: 'Can I go to the movies tonight?', 
              timestamp: '2023-07-14T11:45:00Z' 
            } 
          },
          { 
            _id: 'siblings', 
            name: 'Siblings', 
            type: 'group', 
            members: ['Elyse', 'Jasmine', 'Roberto'], 
            lastMessage: { 
              sender: 'Jasmine', 
              content: 'Anyone want to play a board game?', 
              timestamp: '2023-07-13T20:15:00Z' 
            } 
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/chat/rooms');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Get messages for a specific chat room
// Endpoint: GET /api/chat/room/:id/messages
// Request: {}
// Response: { messages: Array<{ id: string, sender: string, content: string, timestamp: string, attachments: Array<{ type: string, url: string }> }> }
export const getChatMessages = (roomId: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      if (roomId === 'family') {
        resolve({
          messages: [
            { 
              _id: '1', 
              sender: 'Dad', 
              content: 'Good morning everyone!', 
              timestamp: '2023-07-14T08:00:00Z', 
              attachments: [] 
            },
            { 
              _id: '2', 
              sender: 'Jasmine', 
              content: 'Morning!', 
              timestamp: '2023-07-14T08:05:00Z', 
              attachments: [] 
            },
            { 
              _id: '3', 
              sender: 'Mom', 
              content: 'Don\'t forget we have the dentist appointment today at 2pm', 
              timestamp: '2023-07-14T09:15:00Z', 
              attachments: [] 
            },
            { 
              _id: '4', 
              sender: 'Roberto', 
              content: 'I\'ll be home late today', 
              timestamp: '2023-07-14T10:00:00Z', 
              attachments: [] 
            },
            { 
              _id: '5', 
              sender: 'Mom', 
              content: 'Dinner at 6pm!', 
              timestamp: '2023-07-14T10:30:00Z', 
              attachments: [] 
            }
          ]
        });
      } else if (roomId === 'mom-elyse') {
        resolve({
          messages: [
            { 
              _id: '1', 
              sender: 'Mom', 
              content: 'How was school today?', 
              timestamp: '2023-07-14T15:00:00Z', 
              attachments: [] 
            },
            { 
              _id: '2', 
              sender: 'Elyse', 
              content: 'It was good! Got an A on my math test!', 
              timestamp: '2023-07-14T15:10:00Z', 
              attachments: [
                { type: 'image', url: 'https://placehold.co/600x400?text=Math+Test' }
              ] 
            },
            { 
              _id: '3', 
              sender: 'Mom', 
              content: 'That\'s great! So proud of you!', 
              timestamp: '2023-07-14T15:15:00Z', 
              attachments: [] 
            },
            { 
              _id: '4', 
              sender: 'Elyse', 
              content: 'Can I go to the movies tonight?', 
              timestamp: '2023-07-14T11:45:00Z', 
              attachments: [] 
            }
          ]
        });
      } else {
        resolve({
          messages: [
            { 
              _id: '1', 
              sender: 'Elyse', 
              content: 'Hey guys, what are you up to?', 
              timestamp: '2023-07-13T19:00:00Z', 
              attachments: [] 
            },
            { 
              _id: '2', 
              sender: 'Roberto', 
              content: 'Just playing some video games', 
              timestamp: '2023-07-13T19:05:00Z', 
              attachments: [] 
            },
            { 
              _id: '3', 
              sender: 'Jasmine', 
              content: 'I\'m doing some homework', 
              timestamp: '2023-07-13T19:10:00Z', 
              attachments: [] 
            },
            { 
              _id: '4', 
              sender: 'Jasmine', 
              content: 'Anyone want to play a board game?', 
              timestamp: '2023-07-13T20:15:00Z', 
              attachments: [] 
            }
          ]
        });
      }
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/chat/room/${roomId}/messages`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Send a message to a chat room
// Endpoint: POST /api/chat/room/:id/message
// Request: { content: string, attachments?: Array<{ type: string, url: string }> }
// Response: { success: boolean, message: { id: string, sender: string, content: string, timestamp: string, attachments: Array<{ type: string, url: string }> } }
export const sendChatMessage = (roomId: string, data: { content: string, attachments?: Array<{ type: string, url: string }> }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        message: { 
          _id: Math.random().toString(36).substr(2, 9), 
          sender: 'You', 
          content: data.content, 
          timestamp: new Date().toISOString(), 
          attachments: data.attachments || [] 
        } 
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post(`/api/chat/room/${roomId}/message`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new chat room
// Endpoint: POST /api/chat/room
// Request: { name: string, type: string, members: Array<string> }
// Response: { success: boolean, room: { id: string, name: string, type: string, members: Array<string>, lastMessage: null } }
export const createChatRoom = (data: { name: string, type: string, members: Array<string> }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        room: { 
          _id: Math.random().toString(36).substr(2, 9), 
          ...data, 
          lastMessage: null 
        } 
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/chat/room', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};